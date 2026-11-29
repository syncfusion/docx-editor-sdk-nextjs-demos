'use client';
import { useEffect, useRef } from 'react';
import { DocumentEditorContainerComponent, Toolbar, Ribbon } from '@syncfusion/ej2-react-documenteditor';
import { TitleBar } from '../title-bar';
import { CheckBoxComponent } from '@syncfusion/ej2-react-buttons';
import { createSpinner, showSpinner, hideSpinner } from '@syncfusion/ej2-popups';
import '../default.component.css';
import { defaultDocument } from '../data';

// Inject required modules
DocumentEditorContainerComponent.Inject(Toolbar,Ribbon);

const RibbonCustomization = () => {
    
    useEffect(() => {
        rendereComplete();
    }, [])
    let hostUrl =
        "https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/";
    let containerRef = useRef<DocumentEditorContainerComponent>(null);
    let titleBar;
    
    // Refs for checkboxes
    const showHomeTabCheckBoxRef = useRef(null);
    const showClipboardCheckBoxRef = useRef(null);
    const showItemCheckBoxRef = useRef(null);
    const enableItemCheckBoxRef = useRef(null);
    const onLoadDefault =() =>{
        containerRef.current.documentEditor.open(JSON.stringify(defaultDocument));
        containerRef.current.documentEditor.documentName = "Ribbon Customization";
        titleBar.updateDocumentTitle();
        containerRef.current.documentChange = () => {
            titleBar.updateDocumentTitle();
            containerRef.current.documentEditor.focusIn();
        };
    };
    const rendereComplete = () => {
        window.onbeforeunload = function () {
            return "Want to save your changes?";
        };
        containerRef.current.documentEditor.pageOutline = "#E0E0E0";
        containerRef.current.documentEditor.acceptTab = true;
        containerRef.current.documentEditor.resize();
        titleBar = new TitleBar(
            document.getElementById("documenteditor_titlebar"),
            containerRef.current.documentEditor,
            true
        );
        onLoadDefault();
        titleBar.showButtons(false);
    };

    // Home tab visibility change handler
    const homeTabChange = (args) => {
        // Show/hide the Home tab
        containerRef.current.ribbon.showTab('Home', args.checked);
    };

    // Clipboard group visibility change handler
    const clipboardGroupChange = (args) => {
        // Show/hide the Clipboard group in Home tab
        containerRef.current.ribbon.showGroup({ tabId: 'Home', index: 1 }, args.checked);
    };

    // Bold & Italic items visibility change handler
    const itemVisibilityChange = (args) => {
        // Show/hide Bold & Italic items in Home tab
        containerRef.current.ribbon.showItems({ tabId: 'Home', groupIndex: 2, itemIndexes: [5, 6] }, args.checked);
    };

    // Underline item enable/disable handler
    const itemEnableChange = (args) => {
        // Enable/disable Underline item in Home tab
        containerRef.current.ribbon.enableItems({ tabId: 'Home', groupIndex: 2, itemIndexes: [7] }, args.checked);
    };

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
        let url = containerRef.current.documentEditor.serviceUrl + 'Export';
        let http = new XMLHttpRequest();
        http.open('POST', url);
        http.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
        http.responseType = 'blob';

        let sfdt = {
            Content: containerRef.current.documentEditor.serialize(),
            Filename: containerRef.current.documentEditor.documentName,
            Format: '.' + format,
        };

        http.onload = (): void => {
            if (http.status === 200) {
                let responseData = http.response;
                let blobUrl = URL.createObjectURL(responseData);
                let downloadLink = document.createElement('a');
                downloadLink.href = blobUrl;
                downloadLink.download = containerRef.current.documentEditor.documentName + '.' + format.toLowerCase();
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
        <div className='control-pane'>
            <div className="col-lg-9 control-section">
                <div id='documenteditor_titlebar' className="e-de-ctn-title"></div>
                <div id="documenteditor_container_body">
                    <DocumentEditorContainerComponent 
                        id="container" 
                        ref={containerRef}
                        style={{ 'display': 'block' }}
                        height={'590px'} 
                        serviceUrl={hostUrl} 
                        enableToolbar={true} 
                        toolbarMode= {'Ribbon'}
                        ribbonLayout={'Classic'}
                        locale='en-US'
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
            <div className="col-lg-3 property-section">
                <div className="property-panel-header">
                    Customize Ribbon
                </div>
                <div className="content-wrapper">
                    <CheckBoxComponent 
                        id="showHomeTab" 
                        title="Show/Hide the Home tab" 
                        ref={showHomeTabCheckBoxRef}
                        label='Show/Hide Home Tab'
                        checked={true} 
                        change={homeTabChange} 
                    />
                </div><br/>

                <div className="content-wrapper">
                    <CheckBoxComponent 
                        id="showClipboard" 
                        title="Show/Hide the Clipboard group in Home tab" 
                        ref={showClipboardCheckBoxRef}
                        label='Show/Hide Clipboard Group'
                        checked={true} 
                        change={clipboardGroupChange} 
                    />
                </div><br/>

                <div className="content-wrapper">
                    <CheckBoxComponent 
                        id="showItem" 
                        title="Show/Hide the items in Insert Tab" 
                        ref={showItemCheckBoxRef}
                        label='Show/Hide Bold & Italic Items'
                        checked={true} 
                        change={itemVisibilityChange} 
                    />
                </div><br/>

                <div className="content-wrapper">
                    <CheckBoxComponent 
                        id="enableItem" 
                        title="Enable/Disable the items in Insert Tab" 
                        ref={enableItemCheckBoxRef}
                        label='Enable/Disable Underline Item'
                        checked={true} 
                        change={itemEnableChange} 
                    />
                </div><br/>
            </div>
            <div id="action-description">
                <p>The Ribbon UI in the Document Editor supports extensive customization, allowing you to personalize the built-in tabs, groups, and items to suit your application's requirements. This example demonstrates how to customize the ribbon in the Document Editor by showing or hiding tabs, groups, and items.</p>
            </div>
            <div id="description">
                <p>The Document Editor Ribbon UI allows you to:</p>
                <ul>
                    <li>Personalize built-in tabs, groups, and items</li>
                    <li>Modify predefined file menu options</li>
                    <li>Add a customized backstage menu (automatically hides the default file menu)</li>
                    <li>Show/hide existing ribbon tabs like Home tab or Insert tab</li>
                    <li>Show/hide existing groups and items within groups</li>
                    <li>Enable/disable specific items in groups</li>
                    <li>Create new custom tabs, groups within existing tabs, and items within existing groups</li>
                </ul>

                <p style={{ 'display': 'block' }}>
                    Explore complete customization options in our
                    <a target="_blank" href="https://help.syncfusion.com/document-processing/word/word-processor/react/ribbon/">ribbon customization
                        documentation</a>.
                </p>
            </div>
        </div>
    );
};

export default RibbonCustomization;