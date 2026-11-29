'use client';
import { useEffect, useRef } from 'react';
import { DocumentEditorContainerComponent, Toolbar } from '@syncfusion/ej2-react-documenteditor';
import { TitleBar } from '../title-bar';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import '../default.component.css';
import { defaultDocument } from '../data';
import { MultiSelectComponent, CheckBoxSelection, Inject } from '@syncfusion/ej2-react-dropdowns';
import { CheckBoxComponent } from '@syncfusion/ej2-react-buttons';
DocumentEditorContainerComponent.Inject(Toolbar);
// tslint:disable:max-line-length
const ToolbarCustomization = () => {
    useEffect(() => {
        
        rendereComplete();
    }, [])
    let items = [
        "New",
        "Open",
        "Undo",
        "Redo",
        "Comments",
        "Image",
        "Table",
        "Hyperlink",
        "Bookmark",
        "TableOfContents",
        "Header",
        "Footer",
        "PageSetup",
        "PageNumber",
        "Break",
        "Find",
        "LocalClipboard",
        "RestrictEditing",
    ];
    const hostUrl: string =
        "https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/";
    let container = useRef<DocumentEditorContainerComponent>(null);
    let multiSelect = useRef<MultiSelectComponent>(null);
    let titleBar: TitleBar;
    const onLoadDefault = (): void => {
        container.current.documentEditor.open(JSON.stringify(defaultDocument));
        container.current.documentEditor.documentName = "Toolbar Customization";
        container.current.documentEditorSettings.showRuler = true;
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
    const customize = () => {
        let toolbaritems: any = multiSelect.current.value;
        container.current.toolbarItems = toolbaritems;
    };
    return (
        <div className="control-pane">
            <div className="col-lg-9 control-section">
                <div id="documenteditor_titlebar" className="e-de-ctn-title"></div>
                <div id="documenteditor_container_body">
                    <DocumentEditorContainerComponent
                        id="container"
                        ref={container}
                        style={{ display: "block" }}
                        height={"590px"}
                        serviceUrl={hostUrl}
                        enableToolbar={true}
                        locale="en-US"
                    />
                </div>
            </div>
            <div className="col-lg-3 property-section">
                <div className="property-panel-header">Select toolbar items</div>
                <div>
                    <div id="multigroup" className="control-styles">
                        <MultiSelectComponent
                            id="checkbox"
                            ref={multiSelect}
                            dataSource={items}
                            placeholder="Select toolbar items"
                            mode="CheckBox"
                            showSelectAll={true}
                            showDropDownIcon={true}
                            filterBarPlaceholder="Search toolbar items"
                            popupHeight="350px"
                        >
                            <Inject services={[CheckBoxSelection]} />
                        </MultiSelectComponent>
                    </div>
                    <br></br>
                </div>
                <div className="evtbtn">
                    <ButtonComponent id="customize" onClick={customize.bind(this)}>
                        Customize
                    </ButtonComponent>
                </div>
            </div>
            <div id="action-description">
                <p>
                    This example explains how to show or hide existing items in the
                    toolbar.
                </p>
            </div>
            <div id="description">
                <p>
                    Existing toolbar items can be hidden, shown, enabled, and disabled.
                    Also, new items can be added to the toolbar.
                </p>
                <p style={{ display: "block" }}>
                    {" "}
                    More information about the document editor features can be found in
                    this{" "}
                    <a
                        target="_blank"
                        href="https://help.syncfusion.com/document-processing/word/word-processor/react/how-to/customize-tool-bar/"
                    >
                        documentation section.
                    </a>
                </p>
            </div>
        </div>
    );
}
export default ToolbarCustomization;
