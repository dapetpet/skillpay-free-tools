"""Standard-library workbook writer used by onboarding."""
from io import BytesIO
from xml.etree import ElementTree as ET
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

M='http://schemas.openxmlformats.org/spreadsheetml/2006/main'

R='http://schemas.openxmlformats.org/officeDocument/2006/relationships'

REL='http://schemas.openxmlformats.org/package/2006/relationships'

CT='http://schemas.openxmlformats.org/package/2006/content-types'

def tag(s):return '{'+M+'}'+s

def node(parent,element,**attrs):return ET.SubElement(parent,tag(element),attrs)

def excel_col(n):
    result=''
    while n:n,r=divmod(n-1,26);result=chr(65+r)+result
    return result

def text_cell(v):return ('s',str(v),('standard',0))

def num_cell(v):return ('n',str(v),('standard',0))

def document(element):return ET.tostring(element,encoding='utf-8',xml_declaration=True)

def build_book(sheets,style_keys):
    ET.register_namespace('',M);ET.register_namespace('r',R)
    book=ET.Element(tag('workbook'));groups=node(book,'sheets')
    members={};custom={};base_type='application/vnd.openxmlformats-officedocument.spreadsheetml.'
    types=ET.Element('Types',xmlns=CT)
    ET.SubElement(types,'Default',Extension='rels',ContentType='application/vnd.openxmlformats-package.relationships+xml')
    ET.SubElement(types,'Default',Extension='xml',ContentType='application/xml')
    def override(path,kind):ET.SubElement(types,'Override',PartName='/'+path,ContentType=base_type+kind+'+xml')
    override('xl/workbook.xml','sheet.main');override('xl/styles.xml','styles')
    rels=ET.Element('Relationships',xmlns=REL)
    for i,(name,rows) in enumerate(sheets,1):
        node(groups,'sheet',name=name,sheetId=str(i),**{'{'+R+'}id':'rId'+str(i)})
        path='worksheets/sheet'+str(i)+'.xml';ET.SubElement(rels,'Relationship',Id='rId'+str(i),Type=R+'/worksheet',Target=path)
        ws=ET.Element(tag('worksheet'));views=node(ws,'sheetViews');view=node(views,'sheetView',workbookViewId='0');node(view,'pane',ySplit='1',topLeftCell='A2',activePane='bottomLeft',state='frozen')
        cols=node(ws,'cols')
        for j in range(1,len(rows[0])+1):node(cols,'col',min=str(j),max=str(j),width='26' if j<=3 else '20',customWidth='1')
        sd=node(ws,'sheetData')
        for ri,values in enumerate(rows,1):
            row=node(sd,'row',r=str(ri))
            for ci,cell in enumerate(values,1):
                if cell is None:continue
                typ,val,sty=cell;style=1 if ri==1 else style_keys[sty]
                el=node(row,'c',r=excel_col(ci)+str(ri),s=str(style),t='inlineStr' if typ=='s' else typ)
                if typ=='s':
                    t=node(node(el,'is'),'t');t.set('{http://www.w3.org/XML/1998/namespace}space','preserve');t.text=val
                else:node(el,'v').text=val
        node(ws,'autoFilter',ref='A1:'+excel_col(len(rows[0]))+str(len(rows)))
        members['xl/'+path]=document(ws);override('xl/'+path,'worksheet')
    style=ET.Element(tag('styleSheet'));numfmts=node(style,'numFmts')
    for kind,val in style_keys:
        if kind=='custom':custom[val]=164+len(custom);node(numfmts,'numFmt',numFmtId=str(custom[val]),formatCode=val)
    numfmts.set('count',str(len(custom)))
    fonts=node(style,'fonts',count='2')
    for bold in (False,True):
        f=node(fonts,'font');node(f,'name',val='Calibri');node(f,'sz',val='11')
        if bold:node(f,'b');node(f,'color',rgb='FFFFFFFF')
    fills=node(style,'fills',count='3')
    for pattern in ('none','gray125','solid'):
        pf=node(node(fills,'fill'),'patternFill',patternType=pattern)
        if pattern=='solid':node(pf,'fgColor',rgb='FF20594A')
    borders=node(style,'borders',count='1');node(borders,'border')
    xfs=node(style,'cellStyleXfs',count='1');node(xfs,'xf',numFmtId='0',fontId='0',fillId='0',borderId='0')
    xfs=node(style,'cellXfs',count=str(len(style_keys)+1))
    for k in sorted([('header',0),*style_keys],key=lambda k:1 if k[0]=='header' else style_keys[k]):
        kind,val=k;header=kind=='header';fmt=custom[val] if kind=='custom' else val
        node(xfs,'xf',numFmtId=str(fmt),fontId='1' if header else '0',fillId='2' if header else '0',borderId='0',xfId='0',applyNumberFormat='1')
    node(node(style,'cellStyles',count='1'),'cellStyle',name='Normal',xfId='0',builtinId='0')
    ET.SubElement(rels,'Relationship',Id='rStyles',Type=R+'/styles',Target='styles.xml')
    top=ET.Element('Relationships',xmlns=REL);ET.SubElement(top,'Relationship',Id='rId1',Type=R+'/officeDocument',Target='xl/workbook.xml')
    members.update({'[Content_Types].xml':document(types),'_rels/.rels':document(top),'xl/workbook.xml':document(book),'xl/styles.xml':document(style),'xl/_rels/workbook.xml.rels':document(rels)})
    result=BytesIO()
    with ZipFile(result,'w') as z:
        for name,raw in sorted(members.items()):
            entry=ZipInfo(name,(2026,1,1,0,0,0));entry.compress_type=ZIP_DEFLATED;z.writestr(entry,raw,compresslevel=6)
    return result.getvalue()
