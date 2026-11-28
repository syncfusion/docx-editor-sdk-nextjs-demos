'use client';
import { useEffect, useRef } from 'react';
import { DocumentEditorContainerComponent, Toolbar } from '@syncfusion/ej2-react-documenteditor';
import { TitleBar } from '../title-bar';
import '../default.component.css';
import { defaultDocument } from '../data';
import { RadioButtonComponent } from '@syncfusion/ej2-react-buttons';
import { CheckBoxComponent } from '@syncfusion/ej2-react-buttons';
import { ChangeEventArgs } from '@syncfusion/ej2-buttons';
DocumentEditorContainerComponent.Inject(Toolbar);
// tslint:disable:max-line-length
const ColorPickerCustomization = () => {
    useEffect(() => {
        
        rendereComplete();
    }, [])
    let hostUrl: string =
        "https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/";
    let container = useRef<DocumentEditorContainerComponent>(null);
    let palleteRadio= useRef<RadioButtonComponent>(null);
    let pickerRadio= useRef<RadioButtonComponent>(null);
    let titleBar: TitleBar;
    const onLoadDefault =(): void =>{
        container.current.documentEditor.open(JSON.stringify(defaultDocument));
        container.current.documentEditor.documentName = "Getting Started";
        container.current.documentEditorSettings.showRuler = true;
        container.current.documentEditorSettings.colorPickerSettings= { mode: 'Palette', modeSwitcher: true, showButtons: true };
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
    };
    const initializePicker=(args: ChangeEventArgs)=>{
        let isPicker = pickerRadio.current.checked;
        if (isPicker) {
            container.current.documentEditorSettings.colorPickerSettings = { mode:'Picker'};
        }
    }
    const initializePalette=(args: ChangeEventArgs)=>{
        let isPalette = palleteRadio.current.checked;
        if (isPalette) {
            container.current.documentEditorSettings.colorPickerSettings = { mode:'Palette'};
        }
    }
    const showButtons=(args: ChangeEventArgs)=>{
        container.current.documentEditorSettings.colorPickerSettings = {showButtons : args.checked  };
    }
    const modeSwitch=(args: ChangeEventArgs)=>{
        container.current.documentEditorSettings.colorPickerSettings = { modeSwitcher: args.checked };
    }
    return (
        <div className="control-pane">
            <div>
                <div className="control-section col-lg-9">
                    <div id="documenteditor_titlebar" className="e-de-ctn-title"></div>
                    <div id="documenteditor_container_body">
                        <DocumentEditorContainerComponent id="container" ref={container} style={{ display: "block" }} height={"590px"} serviceUrl={hostUrl} enableToolbar={true} locale="en-US"/>
                    </div>
                </div>
                <div className="col-lg-3 property-section">
                <div style={{ paddingTop: '20px' }}>
                    <b>Color picker settings</b>
                </div>
                <table style={{ marginTop: '20px', marginBottom: '30px' }}>
                    <tbody>
                        <tr>
                            <td style={{ width: '50%', paddingTop: '20px' }}>
                                <div>
                                <RadioButtonComponent label="Picker" name="state" value="Picker" change={initializePicker.bind(this)} ref={pickerRadio}></RadioButtonComponent>
                                </div>
                            </td>
                            <td style={{ width: '50%', paddingTop: '20px' }}>
                                <div>
                                <RadioButtonComponent checked={true} label='Palette' name='state' value='Palette' change={initializePalette.bind(this)} ref={palleteRadio}></RadioButtonComponent>
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td style={{ width: '50%', paddingTop: '20px', paddingRight: '20px' }}>
                                <div>
                                <CheckBoxComponent checked={true} label='Show Buttons' change={showButtons.bind(this)}></CheckBoxComponent>
                                </div>        
                            </td>
                            <td style={{ width: '50%', paddingTop: '20px' }}>
                                <div>
                                <CheckBoxComponent checked={true} label='Mode Switcher' change={modeSwitch.bind(this)}></CheckBoxComponent>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
            <div id="action-description">
            <p>This example explains how to customize the color picker used for font, border color in Document.</p>
            </div>
            <div id="description">
                <p>Color picker's can be customized for the default apperance as Picker or Palette mode for font, border color.
                </p>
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
export default ColorPickerCustomization;
