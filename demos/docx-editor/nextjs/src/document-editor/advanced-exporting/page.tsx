'use client';
import { createSpinner, showSpinner, hideSpinner } from '@syncfusion/ej2-popups';
import { useEffect, useRef } from 'react';
import { DocumentEditorContainerComponent, Toolbar, Ribbon } from '@syncfusion/ej2-react-documenteditor';
import { TitleBar } from '../title-bar';
import { DropDownButton } from '@syncfusion/ej2-react-splitbuttons';
import { ListView } from '@syncfusion/ej2-react-lists';
import { SwitchComponent } from '@syncfusion/ej2-react-buttons';
import { defaultDocument } from '../data';
import '../default.component.css';
DocumentEditorContainerComponent.Inject(Toolbar, Ribbon);
// tslint:disable:max-line-length
const AdvancedExportingView = () => {
    useEffect(() => {
        
        rendereComplete();
    }, [])
    let hostUrl: string =
        "https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/";
    let container = useRef<DocumentEditorContainerComponent>(null);
    let titleBar: TitleBar;
    let isDropDownButtonCreated: boolean = false;
    let dataSource: any;
    let drpDownBtn: any;
    let listviewInstance: any;
    let selectHandler: any;
    const initializeExportButton = (): void => {
        if (listviewInstance && drpDownBtn) {
            if (isDropDownButtonCreated) {
                // Destroy previous instances
                listviewInstance.destroy();

                drpDownBtn.destroy();
            }

            drpDownBtn = new DropDownButton({
                target: '#listview',
                cssClass: 'e-caret-hide',
                created: function () {
                    isDropDownButtonCreated = true;
                },
            });

            listviewInstance = new ListView({
                dataSource: dataSource,
                fields: {
                    text: 'text',
                    groupBy: 'category',
                },
                select: selectHandler,
            });

            drpDownBtn.appendTo('#dropdownbtn');
            listviewInstance.appendTo('#listview');
        }
    };
    let toolbarOptions: any = [
        'New',
        'Open',
        {
            tooltipText: 'Export',
            template:
                '<button title="Export" class="e-tbar-btn e-tbtn-txt e-control e-btn e-lib e-dropdown-btn e-caret-hide" type="button" id="dropdownbtn"><span class="e-btn-icon e-icons e-export e-icon-left"></span><span class="e-tbar-btn-text">' +
                'Export' +
                '</span><span class="e-btn-icon e-icons e-icon-right e-caret"></span></button><div id="listview"></div>',
            id: 'dropdownbtn',
            text: 'Export',
        },
        'Separator',
        'Undo',
        'Redo',
        'Separator',
        'Separator',
        'Image',
        'Table',
        'Hyperlink',
        'Bookmark',
        'TableOfContents',
        'Separator',
        'Header',
        'Footer',
        'PageSetup',
        'PageNumber',
        'Break',
        'Separator',
        'Find',
        'Separator',
        'Comments',
        'TrackChanges',
        'Separator',
        'LocalClipboard',
        'Separator',
        'FormFields',
        'UpdateFields',
    ];
    const onLoadDefault =(): void =>{
        // tslint:disable
        dataSource = [
            {
                class: 'data',
                text: 'Word Document (*.docx)',
                id: 'docx',
                category: 'Client side exporting',
            },
            {
                class: 'data',
                text: 'Syncfusion Document Text (*.sfdt)',
                id: 'sfdt',
                category: 'Client side exporting',
            },
            {
                class: 'data',
                text: 'Plain Text (*.txt)',
                id: 'text',
                category: 'Client side exporting',
            },
            {
                class: 'data',
                text: 'Word Template (*.dotx)',
                id: 'dotx',
                category: 'Client side exporting',
            },
            {
                class: 'data',
                text: 'PDF (*.pdf)',
                id: 'pdf',
                category: 'Server side exporting',
            },
            {
                class: 'data',
                text: 'HyperText Markup Language (*.html)',
                id: 'html',
                category: 'Server side exporting',
            },
            {
                class: 'data',
                text: 'OpenDocument Text (*.odt)',
                id: 'odt',
                category: 'Server side exporting',
            },
            {
                class: 'data',
                text: 'Markdown (*.md)',
                id: 'md',
                category: 'Server side exporting',
            },
            {
                class: 'data',
                text: 'Rich Text Format (*.rtf)',
                id: 'rtf',
                category: 'Server side exporting',
            },
            {
                class: 'data',
                text: 'Word XML Document (*.xml)',
                id: 'wordml',
                category: 'Server side exporting',
            },
        ];

        let ddbOption = {
            target: '#listview',
            cssClass: 'e-caret-hide',
            created: function () {
                isDropDownButtonCreated = true;
            },
        };

        drpDownBtn = new DropDownButton(ddbOption);

        listviewInstance = new ListView({
            dataSource: dataSource,
            // Map the appropriate columns to fields property
            fields: { text: 'text', groupBy: 'category' },
            select: change,
        });
        const element = document.getElementById('container');
        function change(args) {
            var value = args.data.id;
            switch (value) {
                case 'docx':
                    container.current.documentEditor.save("Sample", 'Docx');
                    break;
                case 'sfdt':
                    container.current.documentEditor.save("Sample", 'Sfdt');
                    break;
                case 'text':
                    container.current.documentEditor.save("Sample", 'Txt');
                    break;
                case 'dotx':
                    container.current.documentEditor.save("Sample", 'Dotx');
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
            args.item.classList.remove('e-active');
        }
        selectHandler = change;

        function formatSave(type) {
            createSpinner({
                target: element,
            });
            showSpinner(element);
            let format = type;
            let url = container.current.documentEditor.serviceUrl + 'Export';
            let fileName = container.current.documentEditor.documentName;
            let http = new XMLHttpRequest();
            http.open('POST', url);
            http.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
            // Set the responseType to 'blob' to handle binary data
            http.responseType = 'blob';

            // Prepare data to send
            let sfdt = {
                Content: container.current.documentEditor.serialize(),
                Filename: fileName,
                Format: '.' + format
            };

            // Set up event listener for the response
            http.onload = function () {
                if (http.status === 200) {
                    // Handle the response blob here
                    let responseData = http.response;

                    // Create a Blob URL for the response data
                    let blobUrl = URL.createObjectURL(responseData);

                    // Create a link element and trigger the download
                    let downloadLink = document.createElement('a');
                    downloadLink.href = blobUrl;
                    downloadLink.download = fileName + '.' + (format).toLowerCase();
                    document.body.appendChild(downloadLink);
                    hideSpinner(element);
                    downloadLink.click();

                    // Cleanup: Remove the link and revoke the Blob URL
                    document.body.removeChild(downloadLink);
                    URL.revokeObjectURL(blobUrl);
                } else {
                    // Handle errors
                    console.error('Request failed with status:', http.status);
                    hideSpinner(element);
                }
            };

            // Send the request with JSON.stringify(sfdt) as the request body
            http.send(JSON.stringify(sfdt));
        }
        // tslint:enable
        container.current.documentEditor.open(JSON.stringify(defaultDocument));
        container.current.documentEditor.documentName = "Getting Started";
        titleBar.updateDocumentTitle();
        drpDownBtn.appendTo('#dropdownbtn');
        listviewInstance.appendTo('#listview');
        container.current.documentChange = (): void => {
            titleBar.updateDocumentTitle();
            container.current.documentEditor.focusIn();
        };
    };
    const rendereComplete = (): void => {
        window.onbeforeunload = function () {
            return "Want to save your changes?";
        };
        container.current.documentEditor.pageOutline = "#E0E0E0";
        container.current.documentEditor.acceptTab = true;
        container.current.documentEditorSettings.showRuler = true;
        container.current.documentEditor.resize();
        titleBar = new TitleBar(
            document.getElementById("documenteditor_titlebar"),
            container.current.documentEditor,
            true
        );
        onLoadDefault();
        titleBar.showButtons(false);
    };
    const change = (args): void => {
        if (args.checked) {
            container.current.toolbarMode = 'Ribbon';
        }
        else {
            container.current.toolbarMode = 'Toolbar';
            setTimeout(function () {
                initializeExportButton();
            }, 300);
        }
        titleBar.showButtons(container.current.toolbarMode != 'Ribbon')
    }

    const fileMenuItemClick = (args): void => {
        if (args.item.id) {
            let value: string = args.item.id;
            let sampleName = container.current.documentEditor.documentName === '' ? 'sample' : container.current.documentEditor.documentName;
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
    return (<div className='control-pane'>
            <div className='control-section'>
                <div className="flex-container">
                    <label className="switchLabel" htmlFor="toolbarSwitch">Ribbon UI</label>
                    <div className="e-message render-mode-info">
                        <span className="e-msg-icon render-mode-info-icon" title="Turn OFF to switch from Ribbon to toolbar UI"></span>
                    </div>
                    <SwitchComponent cssClass="buttonSwitch" id="toolbarSwitch" change={change} checked={true}></SwitchComponent>
                </div>
                <div id='documenteditor_titlebar' className="e-de-ctn-title"></div>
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
                    toolbarItems={toolbarOptions}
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
                <p>This example illustrates how to efficiently export a document to various formats using the DocumentEditor. You can seamlessly convert your content into formats such as PDF, RTF, HTML, ODT, WordML, Plain Text, Word Template, and Markdown.</p>
            </div>
            <div id="description">
                <p>In this example, Document Editor provides exporting of the document as follows</p>
                <p style={{ "display": "block" }}>Client-side exporting</p>
                <ul>
                <li>Syncfusion Document Text (*.sfdt)</li>
                    <li>Word Document (*.docx)</li>
                    <li>Word Template (*.dotx)</li>
                    <li>Plain Text (*.txt)</li>
                </ul>
                <p style={{ "display": "block" }}>Server-side exporting</p>
                <ul>
                    <li>PDF (*.pdf)</li>
                    <li>HyperText Markup Language (*.html)</li>
                    <li>Rich Text Format (*.rtf)</li>
                    <li>Markdown (*.md)</li>
                    <li>OpenDocument Text (*.odt)</li>
                </ul>
                <p style={{ 'display': 'block' }}> More information about the document editor features can be found in this <a target="_blank" href="https://help.syncfusion.com/document-processing/word/word-processor/react/">documentation section.</a>
                </p>
            </div>
        </div>);

}
export default AdvancedExportingView;
