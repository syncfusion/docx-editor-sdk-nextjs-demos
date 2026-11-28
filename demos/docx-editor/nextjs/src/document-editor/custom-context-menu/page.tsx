'use client';
import { useEffect, useRef } from 'react';
import { DocumentEditorContainerComponent, Toolbar, Ribbon } from '@syncfusion/ej2-react-documenteditor';
import { ContextMenu, MenuEventArgs, MenuItemModel, ContextMenuModel } from '@syncfusion/ej2-navigations';
import { TitleBar } from '../title-bar';
import '../default.component.css';
import { defaultDocument } from '../data';
import { SwitchComponent } from '@syncfusion/ej2-react-buttons';
import { createSpinner, showSpinner, hideSpinner } from '@syncfusion/ej2-popups';
DocumentEditorContainerComponent.Inject(Toolbar, Ribbon);
// tslint:disable:max-line-length
const CustomContextMenuView = () => {
    useEffect(() => {
        
        rendereComplete();
    }, [])
    let hostUrl: string =
        "https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/";
    let container = useRef<DocumentEditorContainerComponent>(null);
    let titleBar: TitleBar;
    const rendereComplete = (): void => {
        window.onbeforeunload = () => {
            return "Want to save your changes?";
        };
        container.current.documentEditor.pageOutline = "#E0E0E0";
        container.current.documentEditor.acceptTab = true;
        container.current.documentEditor.resize();
        titleBar = new TitleBar(
            document.getElementById("documenteditor_titlebar"),
            container.current.documentEditor,
            true
        );
        // custom Options Functionality
        const handleCustomMenuId = (item: string): void => {
            let id: string = container.current.documentEditor.element.id;
            switch (item) {
                case id + "search_in_google":
                    let searchContent: string =
                        container.current.documentEditor.selection.text;
                    if (
                        !container.current.documentEditor.selection.isEmpty &&
                        /\S/.test(searchContent)
                    ) {
                        window.open("http://google.com/search?q=" + searchContent);
                    }
                    break;
            }
        };
        const onLoadDefault = (): void => {
            container.current.documentEditor.open(JSON.stringify(defaultDocument));
            container.current.documentEditor.documentName = "Custom Context Menu";
            container.current.documentEditorSettings.showRuler = true;
            titleBar.updateDocumentTitle();
            container.current.documentChange = (): void => {
                titleBar.updateDocumentTitle();
                container.current.documentEditor.focusIn();
            };
        };
        onLoadDefault();
        titleBar.showButtons(false);
        // creating Custom Options
        let menuItems: MenuItemModel[] = [
            {
                text: "Search In Google",
                id: "search_in_google",
                iconCss: "e-icons e-de-ctnr-find",
            },
        ];
        // adding Custom Options
        container.current.documentEditor.contextMenu.addCustomMenu(
            menuItems,
            false
        );
        // custom Options Select Event
        container.current.documentEditor.customContextMenuSelect = (
            args: any
        ): void => {
            let item: any = args.id;
            handleCustomMenuId(item);
        };
        container.current.documentEditor.customContextMenuBeforeOpen = (
            args: any
        ): void => {
            let search: any = document.getElementById(args.ids[0]);
            search.style.display = "none";
            let searchContent: string =
                container.current.documentEditor.selection.text;
            if (
                !container.current.documentEditor.selection.isEmpty &&
                /\S/.test(searchContent)
            ) {
                search.style.display = "block";
            }
        };
    };
    const change = (args):void=>{
        if (args.checked) {
            container.current.toolbarMode = 'Ribbon';
        }
        else {
            container.current.toolbarMode = 'Toolbar';
        }
        titleBar.showButtons(container.current.toolbarMode != 'Ribbon')
    }

    const fileMenuItemClick = (args): void => {
        if (args.item.id) {
            let sampleName = container.current.documentEditor.documentName === '' ? 'sample' : container.current.documentEditor.documentName;
            let value: string = args.item.id;
            switch (value) {
                case 'docx':
                    container.current.documentEditor.save(sampleName, 'Docx');
                    break;
                case 'sfdt':
                    container.current.documentEditor.save(sampleName, 'Sfdt');
                    break;
                case 'text':
                    container.current.documentEditor.save(sampleName, 'Txt');
                    break;
                case 'dotx':
                    container.current.documentEditor.save(sampleName, 'Dotx');
                    break;
                case 'pdf':
                    formatSave('Pdf');
                    break;
                case 'html':
                    formatSave('Html');
                    break;
                case 'odt':
                    formatSave('Odt');
                    break;
                case 'md':
                    formatSave('Md');
                    break;
                case 'rtf':
                    formatSave('Rtf');
                    break;
                case 'wordml':
                    formatSave('Xml');
                    break;
            }
        }
    }

    const formatSave = (type: string): void => {
        createSpinner({
            target: document.getElementById('container')
        });
        showSpinner(document.getElementById('container'));
        let format: string = type;
        let url = container.current.documentEditor.serviceUrl + 'Export';
        let http = new XMLHttpRequest();
        http.open('POST', url);
        http.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
        http.responseType = 'blob';

        let sfdt = {
            Content: container.current.documentEditor.serialize(),
            Filename: container.current.documentEditor.documentName,
            Format: '.' + format,
        };

        http.onload = (): void => {
            if (http.status === 200) {
                let responseData = http.response;
                let blobUrl = URL.createObjectURL(responseData);
                let downloadLink = document.createElement('a');
                downloadLink.href = blobUrl;
                downloadLink.download = container.current.documentEditor.documentName + '.' + format.toLowerCase();
                document.body.appendChild(downloadLink);
                hideSpinner(document.getElementById('container'));
                downloadLink.click();
                document.body.removeChild(downloadLink);
                URL.revokeObjectURL(blobUrl);
            } else {
                console.error('Request failed with status:', http.status);
                hideSpinner(document.getElementById('container'));
            }
        };

        http.send(JSON.stringify(sfdt));
    }
    return (
        <div className="control-pane">
            <div className="control-section">
                <div className="flex-container">
                                  <label className="switchLabel" htmlFor="toolbarSwitch">Ribbon UI</label>
                            <div className="e-message render-mode-info">
                                <span className="e-msg-icon render-mode-info-icon" title="Turn OFF to switch from Ribbon to toolbar UI"></span>
                            </div>
                                <SwitchComponent cssClass="buttonSwitch" id="toolbarSwitch" change={change} checked={true}></SwitchComponent>
                                </div>
                <div id="documenteditor_titlebar" className="e-de-ctn-title"></div>
                <div id="documenteditor_container_body">
                    <DocumentEditorContainerComponent
                        id="container"
                        ref={container}
                        style={{ display: "block" }}
                        height={"590px"}
                        toolbarMode= {"Ribbon"}
                        serviceUrl={hostUrl}
                        enableToolbar={true}
                        locale="en-US"
                        fileMenuItems={['New', 'Open', {
                            text: 'Export',
                            id: 'custom_item',
                            iconCss: 'e-icons e-export',
                            items: [
                                { id: 'sfdt', text: 'Syncfusion Document Text (*.sfdt)' },
                                { id: 'docx', text: 'Word Document (*.docx)' },
                                { id: 'dotx', text: 'Word Template (*.dotx)' },
                                { id: 'text', text: 'Plain Text (*.txt)' },
                                { id: 'pdf', text: 'PDF (*.pdf)' },
                                { id: 'html', text: 'HyperText Markup Language (*.html)' },
                                { id: 'rtf', text: 'Rich Text Format (*.rtf)' },
                                { id: 'md', text: 'Markdown (*.md)' },
                                { id: 'odt', text: 'OpenDocument Text (*.odt)' },
                                { id: 'wordml', text: 'Word XML Document (*.xml)' }
                            ]
                        }, 'Print']}
                        fileMenuItemClick={fileMenuItemClick}
                    />
                </div>
            </div>
            <div id="action-description">
                <p>
                    This example demonstrates how to add custom option in context menu and
                    some customization for context menu.
                </p>
            </div>
            <div id="description">
                <p>
                    In this example, custom options added to search the selected text in
                    google. The custom options will be visible after selecting the text.
                </p>
                <p style={{ display: "block" }}>Context Menu Customization Features</p>
                <ul>
                    <li>
                        Hide existing menu item and show custom menu item alone. It will be
                        achieved by passing boolean value in second parameter of
                        addCustomMenu() method
                    </li>
                    <li>
                        Show the custom menu item in bottom of the exisiting item. It will
                        be achieved by passing boolean value in third parameter of
                        addCustomMenu() method
                    </li>
                    <li>
                        Customize visibility of the added custom menu item. It will be
                        achieved using the customContextMenuBeforeOpen Event
                    </li>
                    <li>
                        Custom Option Functionality achieved by using the
                        customContextMenuSelect Event
                    </li>
                </ul>
                <p style={{ display: "block" }}>
                    {" "}
                    More information about the document editor features can be found in
                    this{" "}
                    <a
                        target="_blank"
                        href="https://help.syncfusion.com/document-processing/word/word-processor/react/getting-started/"
                    >
                        documentation section.
                    </a>
                </p>
            </div>
        </div>
    );
}
export default CustomContextMenuView;
