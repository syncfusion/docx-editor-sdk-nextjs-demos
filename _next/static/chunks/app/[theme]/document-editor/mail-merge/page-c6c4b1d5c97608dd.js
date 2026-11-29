(self["webpackChunk_N_E"] = self["webpackChunk_N_E"] || []).push([[3729],{

/***/ 321:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  iY: () => (/* reexport */ ej2_lists/* ListBase */.iY),
  uO: () => (/* reexport */ ej2_lists/* ListView */.uO),
  vQ: () => (/* reexport */ ListViewComponent)
});

// UNUSED EXPORTS: FieldSettings, Inject, Sortable, Virtualization, classNames, cssClass, getFieldValues, moveTo

// EXTERNAL MODULE: ./node_modules/next/dist/compiled/react/index.js
var react = __webpack_require__(2115);
// EXTERNAL MODULE: ./node_modules/@syncfusion/ej2-lists/index.js + 8 modules
var ej2_lists = __webpack_require__(7114);
// EXTERNAL MODULE: ./node_modules/@syncfusion/ej2-react-base/index.js + 6 modules
var ej2_react_base = __webpack_require__(4011);
;// ./node_modules/@syncfusion/ej2-react-lists/src/list-view/listview.component.js
var __extends = (undefined && undefined.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();



/**
 * Represents ListView component for React
 * ```
 * <ListViewComponent dataSource={data}/>
 * ```
 */
var ListViewComponent = /** @class */ (function (_super) {
    __extends(ListViewComponent, _super);
    function ListViewComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.initRenderCalled = false;
        _this.checkInjectedModules = true;
        _this.statelessTemplateProps = null;
        _this.templateProps = null;
        _this.immediateRender = false;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    ListViewComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement('div', this.getDefaultAttributes(), [].concat(this.props.children, this.portals));
        }
    };
    return ListViewComponent;
}(ej2_lists/* ListView */.uO));

(0,ej2_react_base/* applyMixins */.XJ)(ListViewComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-lists/src/list-view/index.js


;// ./node_modules/@syncfusion/ej2-react-lists/src/index.js




;// ./node_modules/@syncfusion/ej2-react-lists/index.js
/**
 * index
 */



/***/ }),

/***/ 1557:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   c: () => (/* binding */ TitleBar)
/* harmony export */ });
/* harmony import */ var _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(6717);
/* harmony import */ var _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(9006);
/* harmony import */ var _syncfusion_ej2_splitbuttons__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(3880);



/**
 * Represents document editor title bar.
 */ class TitleBar {
    setTooltipForPopup() {
        const popup = document.getElementById('documenteditor-share-popup');
        if (popup) {
            const items = popup.querySelectorAll('li');
            if (items.length >= 4) {
                items[0].setAttribute('title', 'Download a copy of this document to your computer as an SFDT file.');
                items[1].setAttribute('title', 'Download a copy of this document to your computer as a DOCX file.');
                items[2].setAttribute('title', 'Download a copy of this document to your computer as a DOTX file.');
                items[3].setAttribute('title', 'Download a copy of this document to your computer as a TXT file.');
            }
        }
    }
    // tslint:disable-next-line:max-line-length
    addButton(iconClass, btnText, styles, id, tooltipText, isDropDown, items) {
        let button = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__/* .createElement */ .n)('button', {
            id: id,
            styles: styles
        });
        this.tileBarDiv.appendChild(button);
        button.setAttribute('title', tooltipText);
        if (isDropDown) {
            // tslint:disable-next-line:max-line-length
            let dropButton = new _syncfusion_ej2_splitbuttons__WEBPACK_IMPORTED_MODULE_2__/* .DropDownButton */ .QF({
                select: this.onExportClick,
                items: items,
                iconCss: iconClass,
                cssClass: 'e-caret-hide',
                content: btnText,
                open: ()=>{
                    this.setTooltipForPopup();
                }
            }, button);
            return dropButton;
        } else {
            let ejButton = new _syncfusion_ej2_buttons__WEBPACK_IMPORTED_MODULE_1__/* .Button */ .$n({
                iconCss: iconClass,
                content: btnText
            }, button);
            return ejButton;
        }
    }
    constructor(element, docEditor, isShareNeeded, isRtl, dialogComponent){
        this.initializeTitleBar = (isShareNeeded)=>{
            let downloadText;
            let downloadToolTip;
            let printText;
            let closeToolTip;
            let printToolTip;
            let openText;
            let documentTileText;
            if (!this.isRtl) {
                downloadText = 'Download';
                downloadToolTip = 'Download this document.';
                printText = 'Print';
                printToolTip = 'Print this document (Ctrl+P).';
                closeToolTip = 'Close this document';
                openText = 'Open';
                documentTileText = 'Document Name. Click or tap to rename this document.';
            } else {
                downloadText = 'تحميل';
                downloadToolTip = 'تحميل هذا المستند';
                printText = 'طباعه';
                printToolTip = 'طباعه هذا المستند (Ctrl + P)';
                openText = 'فتح';
                documentTileText = 'اسم المستند. انقر أو اضغط لأعاده تسميه هذا المستند';
            }
            // tslint:disable-next-line:max-line-length
            this.documentTitle = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__/* .createElement */ .n)('label', {
                id: 'documenteditor_title_name',
                styles: 'font-weight:400;text-overflow:ellipsis;white-space:pre;overflow:hidden;user-select:none;cursor:text'
            });
            // tslint:disable-next-line:max-line-length
            this.documentTitleContentEditor = (0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_0__/* .createElement */ .n)('div', {
                id: 'documenteditor_title_contentEditor',
                className: 'single-line'
            });
            this.documentTitleContentEditor.appendChild(this.documentTitle);
            this.tileBarDiv.appendChild(this.documentTitleContentEditor);
            this.documentTitleContentEditor.setAttribute('title', documentTileText);
            let btnStyles = 'float:right;background: transparent;box-shadow:none; font-family: inherit;border-color: transparent;' + 'border-radius: 2px;color:inherit;font-size:12px;text-transform:capitalize;height:28px;font-weight:400;margin-top: 2px;';
            // tslint:disable-next-line:max-line-length
            this.close = this.addButton('e-icons e-close e-de-padding-right', "", btnStyles, 'de-close', closeToolTip, false);
            this.print = this.addButton('e-de-icon-Print e-de-padding-right', printText, btnStyles, 'de-print', printToolTip, false);
            this.open = this.addButton('e-de-icon-Open e-de-padding-right', openText, btnStyles, 'de-open', openText, false);
            let items = [
                {
                    text: 'Syncfusion Document Text (*.sfdt)',
                    id: 'sfdt'
                },
                {
                    text: 'Word Document (*.docx)',
                    id: 'word'
                },
                {
                    text: 'Word Template (*.dotx)',
                    id: 'dotx'
                },
                {
                    text: 'Plain Text (*.txt)',
                    id: 'txt'
                }
            ];
            // tslint:disable-next-line:max-line-length
            this.export = this.addButton('e-de-icon-Download e-de-padding-right', downloadText, btnStyles, 'documenteditor-share', downloadToolTip, true, items);
            if (!isShareNeeded) {
                this.export.element.style.display = 'none';
            } else {
                this.open.element.style.display = 'none';
            }
            if (this.dialogComponent == null) this.close.element.style.display = 'none';
        };
        this.wireEvents = ()=>{
            this.print.element.addEventListener('click', this.onPrint);
            this.close.element.addEventListener('click', this.onClose);
            this.open.element.addEventListener('click', (e)=>{
                if (e.target.id === 'de-open') {
                    let fileUpload = document.getElementById('uploadfileButton');
                    fileUpload.value = '';
                    fileUpload.click();
                }
            });
            this.documentTitleContentEditor.addEventListener('keydown', (e)=>{
                if (e.keyCode === 13) {
                    e.preventDefault();
                    this.documentTitleContentEditor.contentEditable = 'false';
                    if (this.documentTitleContentEditor.textContent === '') {
                        this.documentTitleContentEditor.textContent = 'Document1';
                    }
                }
            });
            this.documentTitleContentEditor.addEventListener('blur', ()=>{
                if (this.documentTitleContentEditor.textContent === '') {
                    this.documentTitleContentEditor.textContent = 'Document1';
                }
                this.documentTitleContentEditor.contentEditable = 'false';
                this.documentEditor.documentName = this.documentTitle.textContent;
            });
            this.documentTitleContentEditor.addEventListener('click', ()=>{
                this.updateDocumentEditorTitle();
            });
        };
        this.updateDocumentEditorTitle = ()=>{
            this.documentTitleContentEditor.contentEditable = 'true';
            this.documentTitleContentEditor.focus();
            window.getSelection().selectAllChildren(this.documentTitleContentEditor);
        };
        // Updates document title.
        this.updateDocumentTitle = ()=>{
            if (this.documentEditor.documentName === '') {
                this.documentEditor.documentName = 'Untitled';
            }
            this.documentTitle.textContent = this.documentEditor.documentName;
        };
        this.onPrint = ()=>{
            this.documentEditor.print();
        };
        this.onClose = ()=>{
            this.dialogComponent.hide();
        };
        this.onExportClick = (args)=>{
            let value = args.item.id;
            switch(value){
                case 'word':
                    this.save('Docx');
                    break;
                case 'sfdt':
                    this.save('Sfdt');
                    break;
                case 'txt':
                    this.save('Txt');
                    break;
                case 'dotx':
                    this.save('Dotx');
                    break;
            }
        };
        this.save = (format)=>{
            // tslint:disable-next-line:max-line-length
            this.documentEditor.save(this.documentEditor.documentName === '' ? 'sample' : this.documentEditor.documentName, format);
        };
        this.showButtons = (show)=>{
            const displayStyle = show ? 'block' : 'none';
            if (this.print) {
                this.print.element.style.display = displayStyle;
            }
            if (this.export) {
                this.export.element.style.display = displayStyle;
            }
        };
        //initializes title bar elements.
        this.tileBarDiv = element;
        this.documentEditor = docEditor;
        this.isRtl = isRtl;
        this.dialogComponent = dialogComponent;
        this.initializeTitleBar(isShareNeeded);
        this.wireEvents();
    }
}


/***/ }),

/***/ 4751:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(5155);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(2115);
/* harmony import */ var _syncfusion_ej2_react_documenteditor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(5779);
/* harmony import */ var _title_bar__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(1557);
/* harmony import */ var _default_component_css__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(9747);
/* harmony import */ var _default_component_css__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_default_component_css__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _data__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(4865);
/* harmony import */ var _syncfusion_ej2_react_popups__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(8888);
/* harmony import */ var _syncfusion_ej2_react_lists__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(321);
/* __next_internal_client_entry_do_not_use__ default auto */ 







_syncfusion_ej2_react_documenteditor__WEBPACK_IMPORTED_MODULE_2__/* .DocumentEditorContainerComponent */ .BdB.Inject(_syncfusion_ej2_react_documenteditor__WEBPACK_IMPORTED_MODULE_2__/* .Toolbar */ .M7E);
// tslint:disable:max-line-length
const MailMerge = ()=>{
    (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(()=>{
        rendereComplete();
    }, []);
    let hostUrl = "https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/";
    let container = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
    let titleBar;
    const onWrapText = (text)=>{
        let content = "";
        let index = text.lastIndexOf(" ");
        content = text.slice(0, index);
        text.slice(index);
        content += '<div class="e-de-text-wrap">' + text.slice(index) + "</div>";
        return content;
    };
    let toolbarOptions = [
        "New",
        "Open",
        "Separator",
        "Undo",
        "Redo",
        "Separator",
        {
            prefixIcon: "sf-icon-InsertMergeField",
            tooltipText: "Insert Field",
            text: onWrapText("Insert Field"),
            id: "InsertField"
        },
        {
            prefixIcon: "sf-icon-FinishMerge",
            tooltipText: "Merge Document",
            text: onWrapText("Merge Document"),
            id: "MergeDocument"
        },
        "Separator",
        "Image",
        "Table",
        "Hyperlink",
        "Bookmark",
        "TableOfContents",
        "Separator",
        "Header",
        "Footer",
        "PageSetup",
        "PageNumber",
        "Break",
        "Separator",
        "Find",
        "Separator",
        "Comments",
        "TrackChanges",
        "Separator",
        "LocalClipboard",
        "RestrictEditing",
        "Separator",
        "FormFields",
        "UpdateFields"
    ];
    let listview;
    let field;
    const closeFieldDialog = ()=>{
        insertFieldDialogObj.hide();
        container.current.documentEditor.focusIn();
    };
    let insertFieldDialogObj = new _syncfusion_ej2_react_popups__WEBPACK_IMPORTED_MODULE_6__/* .Dialog */ .lG({
        header: "Merge Field",
        content: '<div class="dialogContent">' + // tslint:disable-next-line:max-line-length
        '<label class="e-insert-field-label">Name:</label></br><input type="text" id="field_text" class="e-input" placeholder="Type a field to insert eg. FirstName">' + "</div>",
        showCloseIcon: true,
        isModal: true,
        width: "auto",
        height: "auto",
        close: closeFieldDialog,
        buttons: [
            {
                click: ()=>{
                    let fieldNameTextBox = document.getElementById("field_text");
                    let fieldName = fieldNameTextBox.value;
                    if (fieldName !== "") {
                        container.current.documentEditor.editor.insertField("MERGEFIELD " + fieldName + " \\* MERGEFORMAT");
                    }
                    insertFieldDialogObj.hide();
                    container.current.documentEditor.focusIn();
                },
                buttonModel: {
                    content: "Ok",
                    cssClass: "e-flat",
                    isPrimary: true
                }
            },
            {
                click: ()=>{
                    insertFieldDialogObj.hide();
                    container.current.documentEditor.focusIn();
                },
                buttonModel: {
                    content: "Cancel",
                    cssClass: "e-flat"
                }
            }
        ]
    });
    let Data;
    const onLoadDefault = ()=>{
        container.current.documentEditor.open(JSON.stringify(_data__WEBPACK_IMPORTED_MODULE_5__/* .mailmerge */ .C1));
        container.current.documentEditor.documentName = "Mail Merge";
        container.current.documentEditorSettings.showRuler = true;
        let item = toolbarOptions;
        container.current.toolbarItems = item;
        titleBar.updateDocumentTitle();
        container.current.documentChange = ()=>{
            titleBar.updateDocumentTitle();
            container.current.documentEditor.focusIn();
        };
        document.getElementById("listview").addEventListener("dragstart", (event)=>{
            event.dataTransfer.setData("Text", event.target.innerText);
            event.target.classList.add("de-drag-target");
        });
        // Prevent default drag over for document editor element
        document.getElementById("container").addEventListener("dragover", (event)=>{
            event.preventDefault();
        });
        // Drop Event for document editor element
        document.getElementById("container").addEventListener("drop", (e)=>{
            let text = e.dataTransfer.getData("Text");
            container.current.documentEditor.selection.select({
                x: e.offsetX,
                y: e.offsetY,
                extend: false
            });
            insertField(text);
        });
        document.addEventListener("dragend", (event)=>{
            if (event.target.classList.contains("de-drag-target")) {
                event.target.classList.remove("de-drag-target");
            }
        });
        Data = [
            {
                text: "ProductName",
                category: "Drag or click the field to insert.",
                htmlAttributes: {
                    draggable: true
                }
            },
            {
                text: "ShipName",
                category: "Drag or click the field to insert.",
                htmlAttributes: {
                    draggable: true
                }
            },
            {
                text: "CustomerID",
                category: "Drag or click the field to insert.",
                htmlAttributes: {
                    draggable: true
                }
            },
            {
                text: "Quantity",
                category: "Drag or click the field to insert.",
                htmlAttributes: {
                    draggable: true
                }
            },
            {
                text: "UnitPrice",
                category: "Drag or click the field to insert.",
                htmlAttributes: {
                    draggable: true
                }
            },
            {
                text: "Discount",
                category: "Drag or click the field to insert.",
                htmlAttributes: {
                    draggable: true
                }
            },
            {
                text: "ShipAddress",
                category: "Drag or click the field to insert.",
                htmlAttributes: {
                    draggable: true
                }
            },
            {
                text: "ShipCity",
                category: "Drag or click the field to insert.",
                htmlAttributes: {
                    draggable: true
                }
            },
            {
                text: "ShipCountry",
                category: "Drag or click the field to insert.",
                htmlAttributes: {
                    draggable: true
                }
            },
            {
                text: "OrderId",
                category: "Drag or click the field to insert.",
                htmlAttributes: {
                    draggable: true
                }
            },
            {
                text: "OrderDate",
                category: "Drag or click the field to insert.",
                htmlAttributes: {
                    draggable: true
                }
            }
        ];
        let listDivElement = document.getElementById("listview");
        const onSelect = (args)=>{
            let fieldName = args.text;
            listView.selectItem(undefined);
            insertField(fieldName);
        };
        let listView = new _syncfusion_ej2_react_lists__WEBPACK_IMPORTED_MODULE_7__/* .ListView */ .uO({
            dataSource: Data,
            fields: {
                tooltip: "category"
            },
            select: onSelect.bind(undefined)
        });
        listView.appendTo(listDivElement);
        container.current.toolbarClick = (args)=>{
            switch(args.item.id){
                case "MergeDocument":
                    mergeDocument();
                    break;
                case "InsertField":
                    showInsertFielddialog(container);
                    break;
            }
        };
    };
    const mergeDocument = ()=>{
        container.current.documentEditor.saveAsBlob("Docx").then((blob)=>{
            let exportedDocumment = blob;
            let fileReader = new FileReader();
            fileReader.onload = ()=>{
                let base64String = fileReader.result;
                let responseData = {
                    fileName: container.current.documentEditor.documentName + ".docx",
                    documentData: base64String
                };
                // let waitingPopUp:HTMLElement = document.getElementById('waiting-popup');
                // let inActiveDiv:HTMLElement = document.getElementById('popup-overlay');
                showHideWaitingIndicator(true);
                let baseUrl = "https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/MailMerge";
                let httpRequest = new XMLHttpRequest();
                httpRequest.open("POST", baseUrl, true);
                httpRequest.setRequestHeader("Content-Type", "application/json;charset=UTF-8");
                httpRequest.onreadystatechange = ()=>{
                    if (httpRequest.readyState === 4) {
                        if (httpRequest.status === 200 || httpRequest.status === 304) {
                            container.current.documentEditor.open(httpRequest.responseText);
                        } else {
                            // Failed to merge document
                            _syncfusion_ej2_react_popups__WEBPACK_IMPORTED_MODULE_6__/* .DialogUtility */ .by.alert({
                                title: "Information",
                                content: "failure to merge document",
                                showCloseIcon: true,
                                closeOnEscape: true
                            });
                        }
                        showHideWaitingIndicator(false);
                    }
                };
                httpRequest.send(JSON.stringify(responseData));
            };
            fileReader.readAsDataURL(blob);
        });
    };
    const showHideWaitingIndicator = (show)=>{
        let waitingPopUp = document.getElementById("waiting-popup");
        let inActiveDiv = document.getElementById("popup-overlay");
        inActiveDiv.style.display = show ? "block" : "none";
        waitingPopUp.style.display = show ? "block" : "none";
    };
    const showInsertFielddialog = (container)=>{
        let instance = undefined;
        if (document.getElementById("insert_merge_field") === null || document.getElementById("insert_merge_field") === undefined) {
            let fieldcontainer = document.createElement("div");
            fieldcontainer.id = "insert_merge_field";
            document.body.appendChild(fieldcontainer);
            insertFieldDialogObj.appendTo("#insert_merge_field");
            fieldcontainer.parentElement.style.position = "fixed";
            fieldcontainer.style.width = "auto";
            fieldcontainer.style.height = "auto";
        }
        insertFieldDialogObj.close = ()=>{
            container.documentEditor.focusIn();
        };
        insertFieldDialogObj.beforeOpen = ()=>{
            container.documentEditor.focusIn();
        };
        insertFieldDialogObj.show();
        let fieldNameTextBox = document.getElementById("field_text");
        fieldNameTextBox.value = "";
    };
    const insertField = (fieldName)=>{
        let fileName = fieldName.replace(/\n/g, "").replace(/\r/g, "").replace(/\r\n/g, "");
        let fieldCode = "MERGEFIELD  " + fileName + "  \\* MERGEFORMAT ";
        container.current.documentEditor.editor.insertField(fieldCode, "«" + fieldName + "»");
        container.current.documentEditor.focusIn();
    };
    const onSelect = (args)=>{
        let fieldName = args.text;
        //this.listview.selectItem(undefined);
        insertField(fieldName);
    };
    const rendereComplete = ()=>{
        window.onbeforeunload = function() {
            return "Want to save your changes?";
        };
        container.current.documentEditor.pageOutline = "#E0E0E0";
        container.current.documentEditor.acceptTab = true;
        container.current.documentEditor.resize();
        titleBar = new _title_bar__WEBPACK_IMPORTED_MODULE_3__/* .TitleBar */ .c(document.getElementById("documenteditor_titlebar"), container.current.documentEditor, true);
        onLoadDefault();
    };
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
        className: "control-pane",
        children: [
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                className: "control-section",
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                        id: "documenteditor_titlebar",
                        className: "e-de-ctn-title"
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                        className: "col-lg-2 control-section",
                        style: {
                            paddingRight: "inherit",
                            paddingTop: "0px",
                            paddingLeft: "5px",
                            height: "590px"
                        },
                        children: [
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("h5", {
                                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("label", {
                                    style: {
                                        display: "block",
                                        margin: "1px",
                                        paddingTop: "5px"
                                    },
                                    children: "Select Field to Insert"
                                })
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                id: "listview"
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                        className: "col-lg-10 control-section",
                        style: {
                            paddingLeft: "0px",
                            paddingRight: "0px",
                            paddingTop: "0px"
                        },
                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_documenteditor__WEBPACK_IMPORTED_MODULE_2__/* .DocumentEditorContainerComponent */ .BdB, {
                            id: "container",
                            ref: container,
                            style: {
                                display: "block"
                            },
                            height: "590px",
                            serviceUrl: hostUrl,
                            enableToolbar: true,
                            locale: "en-US"
                        })
                    })
                ]
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                className: "overlay",
                id: "popup-overlay"
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                id: "waiting-popup",
                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("svg", {
                    className: "circular",
                    height: "40",
                    width: "40",
                    children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("circle", {
                        className: "circle-path",
                        cx: "25",
                        cy: "25",
                        r: "20",
                        fill: "none",
                        strokeWidth: "6",
                        strokeMiterlimit: "10"
                    })
                })
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                id: "action-description",
                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                    children: 'This example demonstrates the mail merge operation in DocumentEditor. Use the "Merge Document" toolbar button to perform the mail merge operation.'
                })
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                id: "description",
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                        children: "Mail merge feature in the DocumentEditor."
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("ul", {
                        children: [
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                                children: "Fields can be inserted using API."
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                                children: "Document generated is mail merged by Syncfusion DocIO on the server-side."
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                                children: "Merged document is opened in the DocumentEditor."
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("p", {
                        style: {
                            display: "block"
                        },
                        children: [
                            " ",
                            "More information about the document editor features can be found in this",
                            " ",
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("a", {
                                target: "_blank",
                                href: "https://help.syncfusion.com/document-processing/word/word-processor/react/web-services/mvc/",
                                children: "documentation section."
                            })
                        ]
                    })
                ]
            })
        ]
    });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (MailMerge);


/***/ }),

/***/ 7255:
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {

Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 4751));


/***/ }),

/***/ 8888:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  lG: () => (/* reexport */ ej2_popups/* Dialog */.lG),
  mq: () => (/* reexport */ DialogComponent),
  by: () => (/* reexport */ ej2_popups/* DialogUtility */.by),
  zD: () => (/* reexport */ ej2_popups/* Popup */.zD),
  m_: () => (/* reexport */ ej2_popups/* Tooltip */.m_),
  b6: () => (/* reexport */ TooltipComponent)
});

// UNUSED EXPORTS: Animation, AnimationSettings, ButtonProps, ButtonsDirective, DialogButtonDirective, PositionData, Spinner, calculatePosition, calculateRelativeBasedPosition, createSpinner, destroy, fit, flip, getMaxZindex, getScrollableParent, getTransformElement, getZindexPartial, getZoomValue, hideSpinner, isCollide, setSpinner, showSpinner

// EXTERNAL MODULE: ./node_modules/@syncfusion/ej2-react-base/index.js + 6 modules
var ej2_react_base = __webpack_require__(4011);
;// ./node_modules/@syncfusion/ej2-react-popups/src/dialog/buttons-directive.js
var __extends = (undefined && undefined.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();

/**
 * `ButtonDirective` represent a button of the react dialog.
 * It must be contained in a Dialog component(`DialogComponent`).
 * ```tsx
 * <DialogComponent showCloseIcon={true}>
 *   <ButtonsDirective>
 *     <DialogbuttonDirective buttonModal={this.okButton}></DialogbuttonDirective>
 *     <DialogbuttonDirective buttonModal={this.cancelButton}></DialogbuttonDirective>
 *   <ButtonsDirective>
 * </DialogComponent>
 * ```
 */
var DialogButtonDirective = /** @class */ (function (_super) {
    __extends(DialogButtonDirective, _super);
    function DialogButtonDirective() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    DialogButtonDirective.moduleName = 'dialogButton';
    return DialogButtonDirective;
}(ej2_react_base/* ComplexBase */.qL));

var ButtonsDirective = /** @class */ (function (_super) {
    __extends(ButtonsDirective, _super);
    function ButtonsDirective() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    ButtonsDirective.propertyName = 'buttons';
    ButtonsDirective.moduleName = 'buttons';
    return ButtonsDirective;
}(ej2_react_base/* ComplexBase */.qL));


// EXTERNAL MODULE: ./node_modules/next/dist/compiled/react/index.js
var react = __webpack_require__(2115);
// EXTERNAL MODULE: ./node_modules/@syncfusion/ej2-popups/index.js + 13 modules
var ej2_popups = __webpack_require__(7995);
;// ./node_modules/@syncfusion/ej2-react-popups/src/dialog/dialog.component.js
var dialog_component_extends = (undefined && undefined.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();



/**
 * Represents the React Dialog Component
 * ```html
 * <Dialog></Dialog>
 * ```
 */
var DialogComponent = /** @class */ (function (_super) {
    dialog_component_extends(DialogComponent, _super);
    function DialogComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.initRenderCalled = false;
        _this.checkInjectedModules = false;
        _this.directivekeys = { 'buttons': 'dialogButton' };
        _this.statelessTemplateProps = ["content"];
        _this.templateProps = null;
        _this.immediateRender = false;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    DialogComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement('div', this.getDefaultAttributes(), [].concat(this.props.children, this.portals));
        }
    };
    return DialogComponent;
}(ej2_popups/* Dialog */.lG));

(0,ej2_react_base/* applyMixins */.XJ)(DialogComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-popups/src/dialog/index.js



;// ./node_modules/@syncfusion/ej2-react-popups/src/tooltip/tooltip.component.js
var tooltip_component_extends = (undefined && undefined.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();



/**
 * Represents the React Tooltip component that displays a piece of information about the target element on mouse hover.
 * ```html
 * <Tooltip content='Tooltip content'>Show Tooltip</Tooltip>
 * ```
 */
var TooltipComponent = /** @class */ (function (_super) {
    tooltip_component_extends(TooltipComponent, _super);
    function TooltipComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.initRenderCalled = false;
        _this.checkInjectedModules = false;
        _this.statelessTemplateProps = null;
        _this.templateProps = null;
        _this.immediateRender = false;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    TooltipComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement('div', this.getDefaultAttributes(), [].concat(this.props.children, this.portals));
        }
    };
    return TooltipComponent;
}(ej2_popups/* Tooltip */.m_));

(0,ej2_react_base/* applyMixins */.XJ)(TooltipComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-popups/src/tooltip/index.js


;// ./node_modules/@syncfusion/ej2-react-popups/src/index.js




;// ./node_modules/@syncfusion/ej2-react-popups/index.js
/**
 * index
 */



/***/ }),

/***/ 9747:
/***/ (() => {

// extracted by mini-css-extract-plugin

/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, [9858,8120,6676,8763,4176,3958,9770,7717,2704,6188,4666,5508,3940,7619,8566,9744,629,5343,3978,1388,3070,41,2675,6143,4865,8441,1684,7358], () => (__webpack_exec__(7255)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ _N_E = __webpack_exports__;
/******/ }
]);