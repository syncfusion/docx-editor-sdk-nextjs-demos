'use client';
import { useEffect, useRef } from 'react';
import { DocumentEditorContainerComponent, Toolbar, Ribbon } from '@syncfusion/ej2-react-documenteditor';
import { TitleBar } from '../title-bar';
import '../default.component.css';
import { englishSfdt, spanishSfdt } from '../data';
import { DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';
import { CheckBoxComponent } from '@syncfusion/ej2-react-buttons';
import { ChangeEventArgs } from '@syncfusion/ej2-buttons';
import { SwitchComponent } from '@syncfusion/ej2-react-buttons';
import { createSpinner, showSpinner, hideSpinner } from '@syncfusion/ej2-popups';
DocumentEditorContainerComponent.Inject(Toolbar, Ribbon);
// tslint:disable:max-line-length
const SpellCheck = () => {
    useEffect(() => {
        
        rendereComplete();
    }, [])
    let hostUrl: string =
        "https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/";
    const languageData = [
        { text: 'English', value: 1033 },
        { text: 'Spanish', value: 1034 },
    ];
    let container = useRef<DocumentEditorContainerComponent>(null);
    let enableSpelling= useRef<CheckBoxComponent>(null);
    let showUnderline= useRef<CheckBoxComponent>(null);
    let showSuggestions= useRef<CheckBoxComponent>(null);
    let titleBar: TitleBar;

    const onLoadDefault =(): void =>{
        container.current.documentEditor.open(JSON.stringify(englishSfdt));
        container.current.documentEditor.documentName = "Spell Checker";

        container.current.documentEditorSettings.showRuler = true;
        container.current.documentEditor.spellChecker.languageID = 1033;
        container.current.documentEditor.spellChecker.removeUnderline = false;
        container.current.documentEditor.spellChecker.allowSpellCheckAndSuggestion = true;
        titleBar.updateDocumentTitle();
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
        }
        titleBar.showButtons(container.current.toolbarMode != 'Ribbon')
    }
    const changeShowSuggestions=(args: any)=>{
        container.current.documentEditor.spellChecker.allowSpellCheckAndSuggestion = args.checked;
    }
    const changeShowUnderline=(args: any)=>{
        container.current.documentEditor.spellChecker.removeUnderline = !args.checked;
    }
    const changeEnableSpelling=(args: any)=>{
        container.current.documentEditor.spellChecker.enableSpellCheck = args.checked;
        const isDisabled = !args.checked;
        (showUnderline as any).current.disabled = isDisabled;
        (showSuggestions as any).current.disabled = isDisabled;
    }
    const onLanguageSelect = (args: any) => {
        const val = parseInt((args.itemData && args.itemData.value) || args.value, 10);
        container.current.documentEditor.spellChecker.languageID = val;
        let langData: string;
        if (container.current.documentEditor.spellChecker.languageID === 1033) {
        langData = JSON.stringify(englishSfdt);
        } else {
        langData = JSON.stringify(spanishSfdt);
        }
        container.current.documentEditor.open(langData);
    };
    const onSelectionChange = () => {
    if (container.current.documentEditor.spellChecker.enableSpellCheck !== (enableSpelling as any).current.checked) {
      (enableSpelling as any).current.checked = container.current.documentEditor.spellChecker.enableSpellCheck;
      (showSuggestions as any).current.disabled =
      (showUnderline as any).current.disabled =
        !(enableSpelling as any).current.checked;
      }
      if (container.current.documentEditor.spellChecker.removeUnderline === (showUnderline as any).current.checked) {
        (showUnderline as any).current.checked = !container.current.documentEditor.spellChecker.removeUnderline;
      }
    }

    const fileMenuItemClick = (args): void => {
        if (args.item.id) {
            let value: string = args.item.id;
            switch (value) {
                case 'docx':
                    container.current.documentEditor.save(container.current.documentEditor.documentName === '' ? 'sample' : container.current.documentEditor.documentName, 'Docx');
                    break;
                case 'sfdt':
                    container.current.documentEditor.save(container.current.documentEditor.documentName === '' ? 'sample' : container.current.documentEditor.documentName, 'Sfdt');
                    break;
                case 'text':
                    container.current.documentEditor.save(container.current.documentEditor.documentName === '' ? 'sample' : container.current.documentEditor.documentName, 'Txt');
                    break;
                case 'dotx':
                    container.current.documentEditor.save(container.current.documentEditor.documentName === '' ? 'sample' : container.current.documentEditor.documentName, 'Dotx');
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
            <div className='row'>
                <div className="control-section col-lg-10">
                    <div className="flex-container">
                        <label className="switchLabel" htmlFor="toolbarSwitch">Ribbon UI</label>
                        <div className="e-message render-mode-info">
                            <span className="e-msg-icon render-mode-info-icon" title="Turn OFF to switch from Ribbon to toolbar UI"></span>
                        </div>
                        <SwitchComponent cssClass="buttonSwitch" id="toolbarSwitch" change={change} checked={true}></SwitchComponent>
                    </div>
                    <div id="documenteditor_titlebar" className="e-de-ctn-title"></div>
                    <div id="documenteditor_container_body">
                        <DocumentEditorContainerComponent id="container" ref={container} style={{ display: "block" }} height={"590px"} serviceUrl={hostUrl} enableToolbar={true} toolbarMode= {"Ribbon"} enableSpellCheck={true} selectionChange={onSelectionChange} locale="en"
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
                        fileMenuItemClick={fileMenuItemClick}/>
                    </div>
                </div>
                <div className="col-lg-2 property-section">
                <div className="property-panel-header">
                    <b>Spell checker settings</b>
                </div>

                <div className="content-wrapper">
                    <DropDownListComponent
                        id="languageDropdown"
                        dataSource={languageData}
                        fields={{ text: 'text', value: 'value' }}
                        value={languageData[0].value}
                        placeholder="Select language"
                        select={onLanguageSelect.bind(this)} 
                    />
                </div><br/>

                <div className="content-wrapper">
                    <CheckBoxComponent checked={true} label='Enable Spelling' change={changeEnableSpelling.bind(this)} ref={enableSpelling}></CheckBoxComponent>
                </div><br/>

                <div className="content-wrapper">
                    <CheckBoxComponent checked={true} label='Show Underline' change={changeShowUnderline.bind(this)} ref={showUnderline}></CheckBoxComponent>
                </div><br/>

                <div className="content-wrapper">
                    <CheckBoxComponent checked={true} label='Show Suggestions' change={changeShowSuggestions.bind(this)} ref={showSuggestions}></CheckBoxComponent>
                </div><br/>

            </div>
        </div>
            <div id="action-description">
            <p>This example demonstrates the built-in spell checking functionality in the Document Editor. You can enable or disable spell checking, configure underline display and suggestion visibility.</p>
            </div>
            <div id="description">
                <p>This example showcases the comprehensive spell‑checking capabilities of the Document Editor, including:
                </p>
                <ul>
                    <li>
                    Real-time error detection to identify misspelled words as you type.
                    </li>
                    <li>
                    A toggle option to enable or disable spell checking.
                    </li>
                    <li>
                    The ability to show or hide wavy underlines for misspelled words.
                    </li>
                    <li>
                    Options to display or hide spelling suggestions for corrections.
                    </li>
                </ul>
                <p style={{ display: "block" }}>
                    {" "}
                    More information about the document editor features can be found in
                    this{" "}
                    <a
                        target="_blank"
                        href="https://help.syncfusion.com/document-processing/word/word-processor/react/"
                    >
                        documentation section.
                    </a>
                </p>
            </div>
        </div>
    );
}
export default SpellCheck;
