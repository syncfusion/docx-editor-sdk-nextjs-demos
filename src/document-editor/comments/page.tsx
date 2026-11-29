'use client';
import { useEffect, useRef } from 'react';
import { DocumentEditorContainerComponent, Toolbar, CommentDeleteEventArgs, Ribbon } from '@syncfusion/ej2-react-documenteditor';
import { TitleBar } from '../title-bar';
import { DialogUtility, createSpinner, showSpinner, hideSpinner } from '@syncfusion/ej2-popups';
import '../default.component.css';
import { comments } from '../data';
import { SwitchComponent } from '@syncfusion/ej2-react-buttons';
DocumentEditorContainerComponent.Inject(Toolbar,Ribbon);
// tslint:disable:max-line-length
const Comments = () => {
    useEffect(() => {
        
        rendereComplete();
    }, [])
    let hostUrl: string =
        "https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/";
        let mentionData: any = [
            { "Name": "Selma Rose", "Eimg": "3", "EmailId": "selma@mycompany.com" },
            { "Name": "Russo Kay", "Eimg": "8", "EmailId": "russo@mycompany.com" },
            { "Name": "Camden Kate", "Eimg": "9", "EmailId": "camden@mycompany.com" },
            { "Name": "Mary Kate", "Eimg": "4", "EmailId": "marry@mycompany.com" },
            { "Name": "Ursula Ann", "Eimg": "2", "EmailId": "ursula@mycompany.com" },
            { "Name": "Margaret", "Eimg": "5", "EmailId": "margaret@mycompany.com" },
            { "Name": "Laura Grace", "Eimg": "6", "EmailId": "laura@mycompany.com" },
            { "Name": "Robert", "Eimg": "8", "EmailId": "robert@mycompany.com" },
            { "Name": "Albert", "Eimg": "9", "EmailId": "albert@mycompany.com" },
            { "Name": "Michale", "Eimg": "10", "EmailId": "michale@mycompany.com" },
            { "Name": "Andrew James", "Eimg": "7", "EmailId": "james@mycompany.com" },
            { "Name": "Rosalie", "Eimg": "4", "EmailId": "rosalie@mycompany.com" },
            { "Name": "Stella Ruth", "Eimg": "2", "EmailId": "stella@mycompany.com" },
            { "Name": "Richard Rose", "Eimg": "10", "EmailId": "richard@mycompany.com" },
            { "Name": "Gabrielle", "Eimg": "3", "EmailId": "gabrielle@mycompany.com" },
            { "Name": "Thomas", "Eimg": "7", "EmailId": "thomas@mycompany.com" },
            { "Name": "Charles Danny", "Eimg": "8", "EmailId": "charles@mycompany.com" },
            { "Name": "Daniel", "Eimg": "10", "EmailId": "daniel@mycompany.com" },
            { "Name": "Matthew", "Eimg": "7", "EmailId": "matthew@mycompany.com" },
            { "Name": "Donald Krish", "Eimg": "9", "EmailId": "donald@mycompany.com" },
            { "Name": "Yohana", "Eimg": "1", "EmailId": "yohana@mycompany.com" },
            { "Name": "Kevin Paul", "Eimg": "10", "EmailId": "kevin@mycompany.com" },
            { "Name": "Andrew Fuller", "Eimg": "3", "EmailId": "andrew@mycompany.com"}
        ];
    let container = useRef<DocumentEditorContainerComponent>(null);
    let titleBar: TitleBar;
    let settings =  {showRuler: true, mentionSettings: { dataSource: mentionData, fields: { text: 'Name' }}, commentSettings: { highlightCommentsByAuthor : true } };
    const onLoadDefault = (): void => {
        container.current.documentEditor.open(JSON.stringify(comments));
        container.current.documentEditor.documentName = "Comments";
        container.current.documentEditor.showComments = true;
        container.current.documentEditorSettings.showRuler = true;
        titleBar.updateDocumentTitle();
        container.current.documentChange = (): void => {
            titleBar.updateDocumentTitle();
            container.current.documentEditor.focusIn();
        };
        container.current.commentDelete = (args: CommentDeleteEventArgs): void => {
            if (args.author !== container.current.documentEditor.currentUser) {
                args.cancel = true;
                DialogUtility.alert({
                    title: "Information",
                    content:
                        "Delete restriction enabled. Only the author of the comment can delete it.",
                    showCloseIcon: true,
                    closeOnEscape: true,
                });
            }
        };
    };
    const rendereComplete = (): void => {
        window.onbeforeunload = function () {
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
        onLoadDefault();
        titleBar.showButtons(false);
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
                        showPropertiesPane={false}
                        locale="en-US"
                        userColor="#b70f34"
                        currentUser="Nancy Davolio"
                        documentEditorSettings={settings}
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
                    This example demonstrates the comments only type of document
                    protection which allows users to add or edit comments alone in the
                    document. To unprotect the document, use password '123'..
                </p>
            </div>
            <div id="description">
                <div>
                    <p>
                        In this example, comments features in the document editor can be
                        found.
                    </p>
                    <ul>
                        <li>Add or edit a comment.</li>
                        <li>Reply to a comment.</li>
                        <li>Resolving the comment discussion.</li>
                        <li>Enable author-based color highlighting for comment markers, selected comments, and comment pane borders.</li>
                    </ul>
                    <p style={{ display: "block" }}>
                        {" "}
                        More information about the document editor features can be found in
                        this{" "}
                        <a
                            target="_blank"
                            href="https://help.syncfusion.com/document-processing/word/word-processor/react/comments/"
                        >
                            documentation section.
                        </a>
                    </p>
                </div>
            </div>
        </div>
    );
}
export default Comments;
