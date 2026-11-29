'use client';
import { DocumentEditorContainerComponent, Toolbar, ContentControlInfo } from '@syncfusion/ej2-react-documenteditor';
import { TitleBar } from '../title-bar';
import { useEffect, useRef, useState } from 'react';
import { TextBoxComponent } from '@syncfusion/ej2-react-inputs';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { isNullOrUndefined } from '@syncfusion/ej2-base';
import { bindUi } from '../data';

import '../default.component.css';
DocumentEditorContainerComponent.Inject(Toolbar);
// tslint:disable:max-line-length
const BindUIToDocument = () => {
    useEffect(() => {
        
        rendereComplete();
    }, []);
    let hostUrl: string = 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/';
    let container = useRef<DocumentEditorContainerComponent>(null);
    let titleBar: TitleBar;
    let placeHolderPrefix = 'placeHolder_';
    const settings ={showRuler: true};
    const nameBox = useRef(null);
    const dateBox = useRef(null);
    const addressBox = useRef(null);
    const phoneBox = useRef(null);
    const emailBox = useRef(null);
    let toolbarOptions: any = [
        'New',
        'Open',
        'Separator',
        'Undo',
        'Redo',
        'Separator',
        'ContentControl',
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

    const onLoadDefault = (): void => {
        container.current.documentEditor.open(JSON.stringify(bindUi));
        container.current.documentEditor.documentName = 'Bind Content Control Data';
        titleBar.updateDocumentTitle();
        container.current.documentChange = (): void => {
            titleBar.updateDocumentTitle();
            container.current.documentEditor.focusIn();
        };
        bindToForm();
    };
    const rendereComplete = () : void => {
        window.onbeforeunload = function () {
            return 'Want to save your changes?';
        }
        container.current.showPropertiesPane = false;
        // this.container.documentEditor.pageOutline = '#E0E0E0';
        // this.container.documentEditor.acceptTab = true;
        container.current.documentEditor.resize();
        titleBar = new TitleBar(document.getElementById('documenteditor_titlebar'), container.current.documentEditor, true);
        onLoadDefault();
    };
    const bindToDocument = () => {
        let bookmarkobj = {};
        const data : any = [];
        bookmarkobj['Name'] = nameBox.current.value;
        bookmarkobj['DOB'] = dateBox.current.value;
        bookmarkobj['Address'] = addressBox.current.value;
        bookmarkobj['Phone'] = phoneBox.current.value;
        bookmarkobj['Email'] = emailBox.current.value;
        if (!isNullOrUndefined(bookmarkobj['Name'])) {
            const contentControlData = { title: placeHolderPrefix + 'Name', tag: '', value: bookmarkobj['Name'], canDelete: false, canEdit: false, type: 'RichText' };
            data.push(contentControlData);
        }
        if (!isNullOrUndefined(bookmarkobj['DOB'])) {
            const contentControlData = { title: placeHolderPrefix + 'DOB', tag: '', value: bookmarkobj['DOB'], canDelete: false, canEdit: false, type: 'Date' };
            data.push(contentControlData);
        }
        if (!isNullOrUndefined(bookmarkobj['Address'])) {
            const contentControlData = { title: placeHolderPrefix + 'Address', tag: '', value: bookmarkobj['Address'], canDelete: false, canEdit: false, type: 'RichText' };
            data.push(contentControlData);
        }
        if (!isNullOrUndefined(bookmarkobj['Phone'])) {
            const contentControlData = { title: placeHolderPrefix + 'Phone', tag: '', value: bookmarkobj['Phone'], canDelete: false, canEdit: false, type: 'RichText' };
            data.push(contentControlData);
        }
        if (!isNullOrUndefined(bookmarkobj['Email'])) {
            const contentControlData = { title: placeHolderPrefix + 'Email', tag: '', value: bookmarkobj['Email'], canDelete: false, canEdit: false, type: 'RichText' };
            data.push(contentControlData);
        }
        container.current.documentEditor.importContentControlData(data);
    };
    const bindToForm = () => {
        let contentControlInfos = container.current.documentEditor.exportContentControlData();
        if(contentControlInfos.length > 0) {
        for (let i = 0; i < contentControlInfos.length; i++){
            if (!isNullOrUndefined(contentControlInfos[i].title) && contentControlInfos[i].title.indexOf('Name') > -1) {
                nameBox.current.value = contentControlInfos[i].value;
              }
              if (!isNullOrUndefined(contentControlInfos[i].title) && contentControlInfos[i].title.indexOf('DOB') > -1) {
                dateBox.current.value = contentControlInfos[i].value;
              }
              if (!isNullOrUndefined(contentControlInfos[i].title) && contentControlInfos[i].title.indexOf('Address') > -1) {
                addressBox.current.value = contentControlInfos[i].value;
              }
              if (!isNullOrUndefined(contentControlInfos[i].title) && contentControlInfos[i].title.indexOf('Phone') > -1) {
                phoneBox.current.value = contentControlInfos[i].value;
              }
              if (!isNullOrUndefined(contentControlInfos[i].title) && contentControlInfos[i].title.indexOf('Email') > -1) {
                emailBox.current.value = contentControlInfos[i].value;
              }
        }
        }
    };
    return (<div className='control-pane'>
            <div className="col-lg-9 control-section">
                <div id='documenteditor_titlebar' className="e-de-ctn-title"></div>
                <div id="documenteditor_container_body">
                    <DocumentEditorContainerComponent 
                        id="container"
                        ref={container}
                        style={{ display: 'block' }}
                        height={'590px'} 
                        serviceUrl={hostUrl} 
                        enableToolbar={true} 
                        locale='en'
                        toolbarItems={toolbarOptions} 
                    />
                </div>
            </div>
            <div className="col-lg-3 property-section">
                <div className="content-wrapper sb-content-tab-header">
                <div className="property-panel-header">Form UI</div>
                    <div>
                        <TextBoxComponent id = "firstName" ref={nameBox} placeholder = "Name" floatLabelType = "Auto" />
                    </div>
                    <div style={{marginTop: '20px',marginBottom: '0px'}}>
                        <TextBoxComponent id = "birthDate"  ref ={dateBox} placeholder = "Date[DD/MM/YYYY]" floatLabelType = "Auto" />
                    </div>
                    <div style={{marginTop: '20px',marginBottom: '0px'}}>
                        <TextBoxComponent  id = "address"  ref={addressBox} placeholder = "Address" floatLabelType = "Auto" />
                    </div>
                    <div style={{marginTop: '20px',marginBottom: '0px'}}>
                        <TextBoxComponent  id = "phone" ref={phoneBox} placeholder = "Phone" floatLabelType = "Auto" />
                    </div>
                    <div style={{marginTop: '20px',marginBottom: '20px'}}>
                        <TextBoxComponent  id = "email" ref={emailBox} placeholder = "Email" floatLabelType = "Auto" />
                    </div>
                     </div>
                    <div className="content-wrapper">
                        <div style={{marginTop: '20px',marginRight: '10px', marginBottom: '10px',marginLeft: '0px'}} >
                            <ButtonComponent  id="BindToDocument" cssClass='e-bind-btn' onClick={bindToDocument.bind(this)}>
                                Bind Form UI Data To Document
                            </ButtonComponent>
                        </div>
                        <div style={{marginTop: '10px', marginBottom: '0px'}} >
                            <ButtonComponent  id="BindToForm" cssClass='e-bind-btn' onClick={bindToForm.bind(this)}>
                                Bind Document Data To Form UI
                            </ButtonComponent>
                        </div>
                    </div>
            </div>
            <div id="defaultDialog"></div>
            <div id="action-description">
                <p>This example showcases how to retrieve content control data from a document and subsequently import data into it.</p>
            </div>
            <div id="description">
                <p>Content controls are individual controls that users can add and customize for use in templates, forms, and documents.</p>
                    <ul>
                        <li>Rich Text: Format and manage rich text with ease, allowing for bold, italic, and underlined text, among
                            other formatting options. This control provides a rich editing experience, making your documents more
                            dynamic and visually appealing.</li>
                        <li>Plain Text: Insert and edit plain text effortlessly, ensuring a clean and straightforward document layout.
                            Ideal for simple text entries without the need for complex formatting.</li>
                        <li>Dropdown List: Create and customize dropdown menus to streamline user input and enhance form functionality.
                            This control simplifies data entry by providing predefined options for users to choose from.</li>
                        <li>Combobox: Combine text input and dropdown options to offer flexible user interaction. Users can either
                            select from a list of predefined choices or enter their own text, increasing versatility.</li>
                        <li>Date Picker: Select and insert dates with an intuitive picker, reducing the chances of formatting errors.
                            This control makes date entry quick and consistent across your documents.</li>
                        <li>Check Box: Add check boxes for easy task tracking and selection, perfect for creating lists and forms. Users
                            can quickly mark items as completed, improving document interactivity.</li>
                        <li>Image: Insert and manage images seamlessly, enhancing the visual appeal of your documents. This control
                            supports various image formats and allows for easy resizing and positioning.</li>
                    </ul>
                    <p style={{ 'display': 'block' }}> More information about the document editor features can be found in this <a target="_blank" href="https://help.syncfusion.com/document-processing/word/word-processor/react/content-control">documentation section.</a>
                    </p>
            </div>
        </div>);

}
export default BindUIToDocument;
