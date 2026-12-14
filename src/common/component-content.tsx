'use client';
import { useEffect, useState } from 'react';
import { Tooltip, TooltipComponent } from '@syncfusion/ej2-react-popups'
import { TabComponent } from '@syncfusion/ej2-react-navigations';
import { ToastComponent } from '@syncfusion/ej2-react-notifications';
import { GridComponent, ColumnsDirective, ColumnDirective } from '@syncfusion/ej2-react-grids';
import { Ajax, Browser, createElement, detach, select, SanitizeHtmlHelper } from '@syncfusion/ej2-base';
import { useRouter, usePathname } from 'next/navigation';
import { category, apiList } from './sample-config';
import Link from 'next/link';
import { setSelectList } from './left-pane';
import { base_path, afterBase } from './utils';

let tabContentToolbar: Element;
let hash: string[];
let sourceTab!: TabComponent;
let srcTab!: TabComponent;
let apiGridHost: HTMLElement;

/**
 * Prevent Tab Swipe Function
 */
function preventTabSwipe(e: any): void {
    if (e.isSwiped) {
        e.cancel = true;
    }
}

declare global {
    interface Window {
        apiList: any;
    }
};

/**
* copy clipboard function
*/
function copyCode() {
    let copyElem = select('#sb-source-tab .e-item.e-active .sb-src-code');
    let textArea: HTMLTextAreaElement = createElement('textArea') as HTMLTextAreaElement;
    textArea.textContent = copyElem.textContent.trim();
    document.body.appendChild(textArea);
    (textArea as HTMLTextAreaElement).select();
    document.execCommand('copy');
    detach(textArea);
    select('.copy-tooltip').ej2_instances[0].close();
}
export function tagShowmore(target: HTMLElement): void {
  if (!target) return;
  target.classList.remove('e-custDesription');
  target.querySelector('#showtag').classList.add('e-display');
  const hideTag = target.querySelector<HTMLElement>('#hidetag');
  if (!hideTag) {
      const tag = document.createElement('a');
      tag.id = 'hidetag';
      tag.innerHTML = ' hide less..';
      target.appendChild(tag);
      tag.addEventListener('click', (e) => {
      e.preventDefault();
      taghideless(target);
    });
  }
  else {
    hideTag.classList.remove('e-display');
  }
}

export function taghideless(target: HTMLElement) {
  if (!target) return;
  const showTag = target.querySelector<HTMLElement>('#showtag');
  const hideTag = target.querySelector<HTMLElement>('#hidetag');
  if (showTag) showTag.classList.remove('e-display');
  if (hideTag) hideTag.classList.add('e-display');
  target.classList.add('e-custDesription');
}

export function postProcessApiTable(): void {
    const gridHost = document.getElementById('api-grid');
    if (!gridHost) { return; }
    const blocks = Array.from(gridHost.querySelectorAll<HTMLElement>('.sb-sample-description'))
    for (const block of blocks) {
        let inner = block.querySelector<HTMLElement>('.sb-api-content');
        if (!inner) {
            const wrap = document.createElement('div');
            wrap.className = 'sb-api-content'
            wrap.innerHTML = block.innerHTML;
            block.innerHTML = '';
            block.appendChild(wrap);
            inner = wrap;
        }
        block.classList.add('e-custDesription');
        if (block.querySelector('#showtag') || block.querySelector('#hidetag')) { continue; }
        const showTag = document.createElement('a');
        showTag.id = 'showtag';
        showTag.innerHTML = ' show more...';
        const hideTag = document.createElement('a');
        hideTag.id = 'hidetag';
        hideTag.innerHTML = ' hide less..';
        hideTag.classList.add('e-display');
        showTag.addEventListener('click', (e) => {
            e.preventDefault();
            tagShowmore(block);
        });
        hideTag.addEventListener('click', (e) => {
            e.preventDefault();
            taghideless(block);
        });
        block.appendChild(showTag);
        block.appendChild(hideTag);
        requestAnimationFrame(() => {
            const isOverflowing = inner.scrollHeight > inner.clientHeight + 2;
            if (!isOverflowing) {
                showTag.remove();
                hideTag.remove();
                block.classList.remove('e-custDesription');
            }
        });
    }
}

export function renderApiTable(data: any[]): void {
    if (!apiGridHost) { apiGridHost = document.getElementById('api-grid'); }
    if (!apiGridHost) { return; }
    apiGridHost.innerHTML = '';
    const grid = createElement('div');
    grid.className = 'e-grid e-gridhover e-responsive e-default';
    const header = createElement('div');
    header.className = 'e-gridheader';
    const headerContent = createElement('div');
    headerContent.className = 'e-headercontent';
    const hTable = createElement('table', { className: 'e-table', attrs: { role: 'grid' } });
    const hColGroup = createElement('colgroup');
    hColGroup.appendChild(createElement('col', { attrs: { style: 'width: 180px' } }));
    hColGroup.appendChild(createElement('col', { attrs: { style: 'width: 180px' } }));
    hColGroup.appendChild(createElement('col', { attrs: { style: 'width: 200px' } }));
    const thead = createElement('thead', { className: 'e-columnheader' });
    const htr = createElement('tr', { className: 'e-columnheader' });
    const th1 = createElement('th', { className: 'e-headercell', attrs: { style: 'text-align: center;' } }); th1.textContent = 'Name';
    const th2 = createElement('th', { className: 'e-headercell' }); th2.textContent = 'Type';
    const th3 = createElement('th', { className: 'e-headercell' }); th3.textContent = 'Description';
    htr.appendChild(th1); htr.appendChild(th2); htr.appendChild(th3);
    thead.appendChild(htr);
    hTable.appendChild(hColGroup);
    hTable.appendChild(thead);
    headerContent.appendChild(hTable);
    header.appendChild(headerContent);
    const content = createElement('div', { className: 'e-gridcontent' });
    const contentInner = createElement('div', { className: 'e-content', attrs: { style: 'overflow-y: auto; height: auto;' } });
    const cTable = createElement('table', { className: 'e-table', attrs: { role: 'grid' } });
    const cColGroup = hColGroup.cloneNode(true);
    const tbody = createElement('tbody');
    const rows: any[] = data || [];
    for (let i = 0; i < rows.length; i++) {
        const r = rows[i];
        const tr = createElement('tr', { className: 'e-row' });
        const td1 = createElement('td', { className: 'e-rowcell e-centeralign', attrs: { 'data-col': 'name' } });
        const a = createElement('a', { attrs: { href: r.link || '#', target: '_blank', rel: 'noopener noreferrer' } });
        a.textContent = r.name || '';
        td1.appendChild(a);
        const td2 = createElement('td', { className: 'e-rowcell', attrs: { 'data-col': 'type' } });
        td2.textContent = r.type || '';
        const td3 = createElement('td', { className: 'e-rowcell', attrs: { 'data-col': 'description' } });
        const descWrap = createElement('div', { className: 'sb-sample-description' });
        const descInner = createElement('div', { className: 'sb-api-content' });
        descInner.innerHTML = (r.description || '').toString();
        descWrap.appendChild(descInner);
        td3.appendChild(descWrap);
        tr.appendChild(td1); tr.appendChild(td2); tr.appendChild(td3);
        tbody.appendChild(tr);
    }
    cTable.appendChild(cColGroup);
    cTable.appendChild(tbody);
    contentInner.appendChild(cTable);
    content.appendChild(contentInner);
    grid.appendChild(header);
    grid.appendChild(content);
    apiGridHost.appendChild(grid);
    tbody.addEventListener('mouseover', (e: any) => {
        const tr = (e.target as HTMLElement).closest('tr');
        if (tr) { tr.classList.add('e-hover'); }
    });
    tbody.addEventListener('mouseout', (e: any) => {
        const tr = (e.target as HTMLElement).closest('tr');
        if (tr) { tr.classList.remove('e-hover'); }
    });
    postProcessApiTable();
}

export function processDeviceDependables(): void {
    if (Browser.isDevice || location.pathname.indexOf('pdfviewer') !== -1) {
        select('.sb-desktop-setting')?.classList.add('sb-hide');
    } else {
        select('.sb-desktop-setting')?.classList.remove('sb-hide');
    }
}

/**
 * Default Source Tab Selection
 */
export function selectDefaultTab(): void {
    if (sourceTab) {
        sourceTab.selectedItem = 0;
    }
    if (srcTab) {
        srcTab.selectedItem = 0;
    }
}

function Content({
    children, theme, removeOverlay, sampleOverlay, viewMobilePropPane
}: {
    children: React.ReactNode, theme: string, removeOverlay: Function, sampleOverlay: Function, viewMobilePropPane: Function
}) {
    const router = useRouter();
    let pathName = usePathname();
    let [apiGridData, setApiGridData] = useState([]);
    let [sourceTabItems, setSourceTabItems] = useState([]);
    let isMobile: boolean;
    //Regex for removing hidden
    const reg: RegExp = /.*custom code start([\S\s]*?)custom code end.*/g;
    const propRegex: RegExp = /-3/;
    const propTwoColRegex: RegExp = /-2/;

    function selectDefaultTab(): void {
        if (sourceTab) {
            sourceTab.selectedItem = 0;
        }
        if (srcTab) {
            srcTab.selectedItem = 0;
        }
    }

    useEffect(() => {
        // Guard against missing elements in certain routes/environments
        select('#mobile-next-sample')?.addEventListener('click', onNextButtonClick);
        select('#mobile-prev-sample')?.addEventListener('click', onPrevButtonClick);
        selectDefaultTab();
        (window as Window).apiList = apiList;
        /**
         * Sample Control Name change
         */
        let sampleNameElement: Element;
        sampleNameElement = select('#component-name>.sb-sample-text');
        let controlElem: Element = select('[control-name="' + pathName.split('/')[2].toLowerCase() + '"]');
        let controlName: string = controlElem ? controlElem.getAttribute('name') as string : toInitiaUpper(hash[2]);
        sampleNameElement.innerHTML = controlName as string;
        sampleNameElement.setAttribute('title', controlName as string);

        /**
         * Bread Crumb
         */
        let catRegex = /(-| )/g;
        let sampleName;
        let categoryName;
        let curObj: any = category[pathName.split('/')[2]][pathName.split('/')[3]];
        categoryName = toInitiaUpper(curObj.category);
        sampleName = curObj.name;
        let categoryFlag: boolean = new RegExp(categoryName.replace(catRegex, ''), 'i').test(controlName.replace(catRegex, ''));
        let breadCrumbComponent: Element = select('.sb-bread-crumb-text>.category-text') as Element;
        let breadCrumSeperator: HTMLElement = select('.category-seperator') as HTMLElement;
        let breadCrumbSubCategory: HTMLElement = select('.sb-bread-crumb-text>.component') as HTMLElement;
        let breadCrumbSample: Element = select('.sb-bread-crumb-text>.crumb-sample');
        breadCrumbComponent.innerHTML = controlName;
        if (!categoryFlag) {
            breadCrumbSubCategory.innerHTML = categoryName;
            breadCrumbSubCategory.style.display = '';
            breadCrumSeperator.style.display = '';
        } else {
            breadCrumbSubCategory.style.display = 'none';
            breadCrumSeperator.style.display = 'none';
        }
        breadCrumbSample.innerHTML = sampleName;
        let title: HTMLElement = select('title') as HTMLElement;
        title.innerHTML = controlName + ' · ' + sampleName + ' · Syncfusion Next.js React UI Components';
        renderSourceTabContent();
        setNavButtonState();
        propertyPanelSettings();
        checkApiTableDataSource();
        setSelectList();
        removeOverlay();
    }, [pathName]);

    function toInitiaUpper(str: string) {
        return str[0].toUpperCase() + str.slice(1).toLowerCase();
    }

    function checkApiTableDataSource() {
        if (!select('#content-tab').ej2_instances) {
            return;
        }
        let data = window.apiList[pathName.split("/").filter(part => part.trim() !== '').slice(1).join('/')] || [];
        if (!data.length || isMobile) {
            select('#content-tab').ej2_instances[0].hideTab(2);
            const host = document.getElementById('api-grid');
            if (host) host.innerHTML = '';
        }
        else {
            select('#content-tab').ej2_instances[0].hideTab(2, false);
            renderApiTable(data);
        }
    }

    function onNextButtonClick(): void {
        selectDefaultTab();
        hash = location.pathname.split('/');
        let currentIndex: number = (window as any).sampleOrder.indexOf(afterBase(location.pathname, 1).join('/'));
        let nextList: string = (window as any).sampleOrder[currentIndex + 1];
        if (currentIndex !== -1) {
            router.push('/' + theme + '/' + nextList);
            sampleOverlay();
        }
        setSelectList();
    }
    function onPrevButtonClick(): void {
        selectDefaultTab();
        hash = location.pathname.split('/');
        let currentIndex: number = (window as any).sampleOrder.indexOf(afterBase(location.pathname, 1).join('/'));
        let prevList: string = (window as any).sampleOrder[currentIndex - 1];
        if (currentIndex !== -1) {
            router.push('/' + theme + '/' + prevList);
            sampleOverlay();
        }
        setSelectList();
    }

    /**
    * Sample Navigation
    */
    function toggleButtonState(id: string, state: boolean): void {
        let ele: HTMLButtonElement = document.getElementById(id) as HTMLButtonElement;
        if (ele) {
            let mobileEle: HTMLButtonElement = document.getElementById('mobile-' + id) as HTMLButtonElement;
            ele.disabled = state;
            mobileEle.disabled = state;
            if (state) {
                mobileEle.classList.add('e-disabled');
                ele.classList.add('e-disabled');
            } else {
                mobileEle.classList.remove('e-disabled');
                ele.classList.remove('e-disabled');
            }
        }
    }

    function setNavButtonState(): void {
        let curIndex: number = (window as any).sampleOrder.indexOf(afterBase(location.pathname, 1).join('/'));
        let sampleLength: number = (window as any).sampleOrder.length - 1;
        if (curIndex === sampleLength) {
            toggleButtonState('next-sample', true);
        } else {
            toggleButtonState('next-sample', false);
        }
        if (curIndex === 0) {
            toggleButtonState('prev-sample', true);
        } else {
            toggleButtonState('prev-sample', false);
        }
    }

    function tabRendered(): void {
        let sampleNavigation: string = '<div class="sb-custom-item sample-navigation"><button id="prev-sample" role="tab" aria-label="Navigate to previous sample" class="sb-navigation-prev">' +
            '<span class="sb-icons sb-icon-Previous"></span></button><button id="next-sample" role="tab" aria-label="Navigate to next sample" class="sb-navigation-next">' +
            '<span class="sb-icons sb-icon-Next"></span></button></div>';
        let contentToolbarTemplate: string = sampleNavigation + '<div class="sb-icons sb-mobile-setting "></div>';

        tabContentToolbar = createElement('div', { className: 'sb-content-toolbar', innerHTML: contentToolbarTemplate });
        select('#sb-content-header').appendChild(tabContentToolbar);

        /**
         * code for copyToolTip
         */

        let previous: Tooltip = new Tooltip({
            content: 'Previous Sample'
        });
        previous.appendTo('#prev-sample');

        let next: Tooltip = new Tooltip({
            content: 'Next Sample'
        });
        select('#right-pane').addEventListener('scroll', function () {
            next.close();
            previous.close();
        });
        next.appendTo('#next-sample');
        select('#next-sample').addEventListener('click', onNextButtonClick);
        select('#prev-sample').addEventListener('click', onPrevButtonClick);
        select('.sb-mobile-setting').addEventListener('click', viewMobilePropPane);
        setNavButtonState();
        propertyPanelSettings();
    }

    function propertyPanelSettings(): void {
        let propBorder: HTMLElement;
        if (!select('.sb-property-border')) {
            propBorder = createElement('div', { className: 'sb-property-border' });
            select('.sb-sample-content-area').firstChild.appendChild(propBorder);
        }
        if (select('.sb-desktop-setting'))
            processDeviceDependables();
        let propPanel: Element = select('#control-content .property-section');
        propBorder = select('.sb-property-border');
        if (propPanel) {
            propPanel.classList.remove('sb-hide');
            if (propRegex.test(propPanel.className)) {
                propBorder.classList.add('sb-prop-md-3');
                propBorder.classList.remove('sb-prop-md-4');
            } else if (propTwoColRegex.test(propPanel.className)) {
                propBorder.classList.add('sb-prop-md-2');
                propBorder.classList.remove('sb-prop-md-4');
            } else {
                propBorder.classList.add('sb-prop-md-4');
                propBorder.classList.remove('sb-prop-md-3');
            }
            propBorder.classList.remove('sb-hide');
        } else {
            propBorder.classList.add('sb-hide');
        }
        let mobileSetting: Element = select('.sb-mobile-setting');
        isMobile = window.matchMedia('(max-width:550px)').matches;
        if (isMobile && mobileSetting) {
            if (propPanel) {
                propPanel.classList.add('sb-hide');
                mobileSetting.classList.remove('sb-hide');
            } else {
                select('.sb-mobile-setting').classList.add('sb-hide');
            }
        }
    }

    function dynamicTab(e: any) {
        let blockEle: HTMLElement = select('#sb-source-tab > .e-content > #e-content-sb-source-tab_' + e.selectedIndex);
        let codeEle = blockEle.children[0];
        if (srcTab) {
            let sourceFile = srcTab.items[e.selectedIndex];
            codeEle.innerHTML = (sourceFile as any).data;
            codeEle.innerHTML = codeEle.innerHTML.replace(reg, '');
            highlightCode(codeEle, (sourceFile as any).properties.content.split('.')[1]);
            setTimeout(() => {
                let sbTabOverlay = select('.sb-tab-overlay');
                sbTabOverlay.classList.add('sb-hide');
            }, 300);
        }
    }

    function highlightCode(codeEle: any, fileType: any) {
        const types: { [key: string]: string } = {
            'tsx': 'text/typescript-jsx',
            'jsx': 'text/jsx',
            'css': 'text/css',
            'js': 'javascript',
            'json': 'application/json'
        };
        const parentEle = codeEle.parentNode;
        if (!parentEle.querySelector('.sb-src-code') && typeof window !== 'undefined') {
            const textELe = document.createElement('textarea');
            textELe.classList.add("sb-src-code");
            textELe.innerHTML = codeEle.innerHTML;
            parentEle.replaceChild(textELe, codeEle);
            (window as any).CodeMirror.fromTextArea(document.querySelector(`#${(parentEle as HTMLElement).id} .sb-src-code`), {
                mode: `${types[fileType]}`,
                theme: `${theme.includes('-dark') || theme.includes('highcontrast') ? 'mbo' : 'default'}`
            });
        }
    }

    function dynamicTabCreation(obj: any) {
        let blockEle = obj.element.querySelector('#e-content' + obj.tabId + '_' + obj.selectedItem).children[0];
        let sourceFile = obj.items[obj.selectedItem];
        blockEle.innerHTML = sourceFile.data;
        blockEle.innerHTML = blockEle.innerHTML.replace(reg, '');
        highlightCode(blockEle, sourceFile.properties.content.split('.')[1]);
    }

    function changeTab(args: any): void {
        if (args.selectedIndex === 1) {
            srcTab.items = sourceTabItems as any;
            srcTab.refresh();
            dynamicTabCreation(srcTab);
        }
        if (args.selectedItem && args.selectedItem.innerText === 'DEMO') {
            let demoSection = document.getElementsByClassName('sb-demo-section')[0];
            if (demoSection) {
                let elementList = demoSection.getElementsByClassName('e-control e-lib');
                for (let i = 0; i < elementList.length; i++) {
                    let instance = (elementList[i] as any).ej2_instances;
                    if (instance && instance[0] && typeof instance[0].refresh === 'function') {
                        instance[0].refresh();
                    }
                    if (instance && instance[0] && instance[0].getModuleName() !== 'DashboardLayout')
                        break;
                }
            }
        }
    }

    function sourceFileList(node: any) {
        for (let samples of node.curViewDS) {
            if (samples.path == afterBase(pathName, 1).join('/')) {
                return samples.sourceFiles;
            }
        }
    }

    function generatePath(path: string): { path: string, displayName: string }[] {
        let splitPath = path.split('/')[3];
        let tsx = [{ path: `${base_path}/src/${path.split('/').slice(2).join('/')}/page.tsx`, displayName: `${splitPath}.tsx` }];
        return tsx;
    }

    function getStringWithOutDescription(code: any, descRegex: any) {
        var lines = code.split('\n');
        var desStartLine = null;
        var desEndLine = null;
        var desInsideDivCnt = 0;
        for (var i = 0; i < lines.length; i++) {
            var curLine = lines[i];
            if (desStartLine) {
                if (/<div/g.test(curLine)) {
                    desInsideDivCnt = desInsideDivCnt + 1;
                }
                if (desInsideDivCnt && /<\/div>/g.test(curLine)) {
                    desInsideDivCnt = desInsideDivCnt - 1;
                }
                else if (!desEndLine && /<\/div>/g.test(curLine)) {
                    desEndLine = i + 1;
                }
            }
            if (descRegex.test(curLine)) {
                desStartLine = i;
            }
        }
        if (desEndLine && desStartLine) {
            lines.splice(desStartLine, desEndLine - desStartLine);
        }
        return lines.join('\n');
    }


    function renderSourceTabContent() {
        let sourcePromise = [];
        let sObj: object[] = [];
        let sampleListFile = select('#controlList').ej2_instances[0];
        let sourceFiles = sourceFileList(sampleListFile) || generatePath(pathName);
        for (let sourceFile of sourceFiles) {
            sourcePromise.push((new Ajax(sourceFile.path, 'GET', false)).send());
            sObj.push({
                header: { text: sourceFile.displayName },
                data: '',
                content: sourceFile.displayName
            });
        }
        Promise.all(sourcePromise).then((results) => {
            results.forEach((value, index) => {
                let sampleContent = value.toString();
                sampleContent = getStringWithOutDescription(sampleContent, /(\'|\")action-description/g);
                sampleContent = getStringWithOutDescription(sampleContent, /(\'|\")description/g);
                sampleContent = sampleContent.replace(/&/g, '&amp;')
                    .replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
                (sObj[index] as any).data = sampleContent;
            });
            setSourceTabItems(sObj as never[]);
        });
        if (Browser.isDevice) {
            if ((window as any).sampleOrder.indexOf(afterBase(pathName, 1).join('/')) == -1) {
                let toastObj = new ToastComponent({
                    position: {
                        X: 'Right'
                    }
                });
                let hideLocation = pathName.split('/')[2];
                toastObj.appendTo('#sb-home');
                setTimeout(() => {
                    toastObj.show({
                        content: `${hideLocation} component not supported in mobile device`
                    });
                }, 200);
                router.push('/' + theme + '/document-editor/default');
            }
        }
    }

    function template(props: any) {
        return (
            <Link href={'https:' + props.link} target="_blank">{props.name}</Link>
        )
    }

    function templateDescription(props: any) {
        return (
            <div className='sb-sample-description'>
                <div className='sb-api-content' dangerouslySetInnerHTML={{ __html: SanitizeHtmlHelper.sanitize(props.description) }}></div>
            </div>
        )
    }

    return (
        <TabComponent id='content-tab' className='sb-content-tab' selecting={preventTabSwipe} selected={changeTab} ref={(t: TabComponent | null) => { if (t) { (sourceTab as any) = t; } }} created={tabRendered}>
            <div id="sb-content" className='sb-content-section'>
                <div id='sb-content-header' className="e-tab-header sb-content-tab-header">
                    <div>
                        <span className="sb-icons sb-icon-Demo"></span>
                        <span className="sb-tab-title"> DEMO </span>
                    </div>
                    <div>
                        <span className="sb-icons sb-icon-Code"></span>
                        <span className="sb-tab-title"> SOURCE </span>
                    </div>
                    <div>
                        <span className="sb-icons sb-icon-API"></span>
                        <span className="sb-tab-title"> API </span>
                    </div>
                </div>

                <div className="e-content sb-sample-content-area">
                    <div>
                        <div className='sb-demo-section'>
                            <div className="control-fluid">
                                <div className="container-fluid">
                                    <div id="control-content">
                                        {children}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div className='sb-source-section'>
                            <div className="sb-tab-overlay sb-hide">
                                <div className="sb-loading">
                                    <svg className="circular" height="40" width="40">
                                        <circle className="path" cx="25" cy="25" r="20" fill="none" strokeWidth="6" strokeMiterlimit="10" />
                                    </svg>
                                </div>
                            </div>
                            <TabComponent id='sb-source-tab' className="sb-source-code-section" headerPlacement='Top' selected={dynamicTab}
                                ref={(t: TabComponent | null) => { if (t) { srcTab = t; } }}
                                selecting={preventTabSwipe}>
                            </TabComponent>
                            <TooltipComponent className="copy-tooltip" content='Copied to clipboard' position='BottomCenter' opensOn='Click' onClick={copyCode} closeDelay={500}>
                                <div className="e-icons copycode"></div>
                            </TooltipComponent>
                        </div>
                    </div>
                    <div>
                    <div id='api-grid' ref={l => apiGridHost = l}>
                    </div>
                    </div>

                </div>
            </div>
        </TabComponent>
    )
}

export default Content