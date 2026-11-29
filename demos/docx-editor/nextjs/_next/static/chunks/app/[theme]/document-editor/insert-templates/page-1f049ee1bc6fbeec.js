(self["webpackChunk_N_E"] = self["webpackChunk_N_E"] || []).push([[7320],{

/***/ 14:
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {

Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 6890));


/***/ }),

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

/***/ 6890:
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
/* harmony import */ var _syncfusion_ej2_react_lists__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(321);
/* harmony import */ var _syncfusion_ej2_react_popups__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(8888);
/* harmony import */ var _syncfusion_ej2_react_buttons__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(8667);
/* harmony import */ var _syncfusion_ej2_popups__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(7995);
/* __next_internal_client_entry_do_not_use__ default auto */ 









_syncfusion_ej2_react_documenteditor__WEBPACK_IMPORTED_MODULE_2__/* .DocumentEditorContainerComponent */ .BdB.Inject(_syncfusion_ej2_react_documenteditor__WEBPACK_IMPORTED_MODULE_2__/* .Toolbar */ .M7E, _syncfusion_ej2_react_documenteditor__WEBPACK_IMPORTED_MODULE_2__/* .Ribbon */ .fHD);
// tslint:disable:max-line-length
const templateListData = [
    {
        text: "Cover Page",
        description: "Provides the key details of the agreement.",
        category: "Drag or click the template to insert.",
        htmlAttributes: {
            draggable: true
        },
        id: 1,
        SfdtObject: _data__WEBPACK_IMPORTED_MODULE_5__/* .insertTemplates_CoverPage */ .s3
    },
    {
        text: "Acceptance",
        description: "Defines the criteria for deliverable acceptance.",
        category: "Drag or click the template to insert.",
        htmlAttributes: {
            draggable: true
        },
        id: 2,
        SfdtObject: _data__WEBPACK_IMPORTED_MODULE_5__/* .insertTemplates_Acceptance */ .ZJ
    },
    {
        text: "Confidentiality & Data Protection",
        description: "Governs confidential information, privacy, and data security requirements.",
        category: "Drag or click the template to insert.",
        htmlAttributes: {
            draggable: true
        },
        id: 3,
        SfdtObject: _data__WEBPACK_IMPORTED_MODULE_5__/* .insertTemplates_Confidentiality */ .C$
    },
    {
        text: "Intellectual Property",
        description: "Establishes ownership of intellectual property rights.",
        category: "Drag or click the template to insert.",
        htmlAttributes: {
            draggable: true
        },
        id: 4,
        SfdtObject: _data__WEBPACK_IMPORTED_MODULE_5__/* .insertTemplates_IntellectualProp */ .Jf
    },
    {
        text: "Warranty & Liability",
        description: "Outlines warranty obligations and liability limitations.",
        category: "Drag or click the template to insert.",
        htmlAttributes: {
            draggable: true
        },
        id: 5,
        SfdtObject: _data__WEBPACK_IMPORTED_MODULE_5__/* .insertTemplates_Warranty */ .eu
    },
    {
        text: "Service Levels",
        description: "Defines agreed service performance standards.",
        category: "Drag or click the template to insert.",
        htmlAttributes: {
            draggable: true
        },
        id: 6,
        SfdtObject: _data__WEBPACK_IMPORTED_MODULE_5__/* .insertTemplates_ServiceLevels */ .KW
    },
    {
        text: "Change Control & Subcontracting",
        description: "Governs project changes and subcontracting arrangements.",
        category: "Drag or click the template to insert.",
        htmlAttributes: {
            draggable: true
        },
        id: 7,
        SfdtObject: _data__WEBPACK_IMPORTED_MODULE_5__/* .insertTemplates_ChangeControl */ .TL
    },
    {
        text: "SLA Targets",
        description: "Specifies service response and resolution commitments.",
        category: "Drag or click the template to insert.",
        htmlAttributes: {
            draggable: true
        },
        id: 8,
        SfdtObject: _data__WEBPACK_IMPORTED_MODULE_5__/* .insertTemplates_SLATargets */ .At
    }
];
const InsertTemplates = ()=>{
    (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(()=>{
        const timer = setTimeout(rendereComplete, 0);
        return ()=>clearTimeout(timer);
    }, []);
    const hostUrl = 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/';
    const [viewTemplateName, setViewTemplateName] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)("Preview Template");
    const container = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
    const listRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
    const dialogRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
    const viewContainerRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
    const [isDialogOpen, setDialogOpen] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false);
    let titleBar;
    const openDoc = (fragmentName)=>{
        const sfdtObj = getSfdtObjectByText(fragmentName);
        if (!sfdtObj) {
            return;
        }
        setViewTemplateName(fragmentName);
        setDialogOpen(true);
        setTimeout(()=>{
            var _viewContainerRef_current, _viewContainerRef_current1;
            (_viewContainerRef_current = viewContainerRef.current) === null || _viewContainerRef_current === void 0 ? void 0 : _viewContainerRef_current.documentEditor.open(JSON.stringify(sfdtObj));
            (_viewContainerRef_current1 = viewContainerRef.current) === null || _viewContainerRef_current1 === void 0 ? void 0 : _viewContainerRef_current1.documentEditor.resize();
        }, 0);
    };
    function dialogOpen() {
        setDialogOpen(true);
        setTimeout(()=>{
            var _viewContainerRef_current_documentEditor, _viewContainerRef_current;
            return (_viewContainerRef_current = viewContainerRef.current) === null || _viewContainerRef_current === void 0 ? void 0 : (_viewContainerRef_current_documentEditor = _viewContainerRef_current.documentEditor) === null || _viewContainerRef_current_documentEditor === void 0 ? void 0 : _viewContainerRef_current_documentEditor.resize();
        }, 0);
    }
    function dialogClose() {
        setDialogOpen(false);
    }
    const getSfdtObjectByText = (searchText)=>{
        const item = templateListData.find((obj)=>obj.text === searchText);
        return item ? item.SfdtObject : null;
    };
    const getSfdtObjectById = (id)=>{
        const item = templateListData.find((obj)=>obj.id.toString() === id.toString());
        return item ? item.SfdtObject : null;
    };
    const pasteSfdt = (idOrText)=>{
        if (!container.current) {
            return;
        }
        let sfdtObj = getSfdtObjectById(idOrText);
        if (!sfdtObj) {
            sfdtObj = getSfdtObjectByText(idOrText.toString());
        }
        if (sfdtObj != null) {
            container.current.documentEditor.editor.paste(JSON.stringify(sfdtObj));
            container.current.documentEditor.focusIn();
        }
        // Clear selection so drop position becomes the active cursor.
        if (listRef.current) {
            listRef.current.selectItem(undefined);
        }
    };
    const onLoadDefault = ()=>{
        container.current.documentEditor.open(JSON.stringify(_data__WEBPACK_IMPORTED_MODULE_5__/* .insertTemplates_Initial */ .QD));
        container.current.documentEditor.documentName = "Insert Templates";
        titleBar.updateDocumentTitle();
        container.current.documentChange = ()=>{
            titleBar.updateDocumentTitle();
            container.current.documentEditor.focusIn();
        };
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
        titleBar.showButtons(false);
        const listDivElement = document.getElementById('listView');
        if (listDivElement) {
            listDivElement.addEventListener('click', (e)=>{
                const target = e.target;
                const button = target.closest('.e-de-view-btn');
                if (button) {
                    e.stopPropagation();
                    e.preventDefault();
                    const id = button.getAttribute('data-id');
                    const row = templateListData.find((x)=>x.id.toString() === id);
                    if (row) {
                        openDoc(row.text);
                    }
                } else {
                    const docRow = target.closest('.doc-row');
                    if (docRow) {
                        e.stopPropagation();
                        e.preventDefault();
                        const id = docRow.getAttribute('data-id');
                        const row = templateListData.find((x)=>x.id.toString() === id);
                        if (row) {
                            pasteSfdt(row.text);
                        }
                    }
                }
            });
            listDivElement.addEventListener('dragstart', (event)=>{
                const target = event.target;
                const fragmentName = target.innerText.split('\n')[0];
                if (fragmentName) {
                    event.dataTransfer.setData('Text', fragmentName);
                    target.classList.add('de-drag-target');
                }
            });
            document.getElementById('container').addEventListener('dragover', (event)=>{
                event.preventDefault();
            });
            document.getElementById('container').addEventListener('drop', (e)=>{
                const fragmentName = e.dataTransfer.getData('Text');
                container.current.documentEditor.selection.select({
                    x: e.offsetX,
                    y: e.offsetY,
                    extend: false
                });
                const row = templateListData.find((x)=>x.text === fragmentName);
                if (row) {
                    pasteSfdt(row.id);
                }
            });
            document.addEventListener('dragend', (event)=>{
                const target = event.target;
                if (target && target.classList.contains('de-drag-target')) {
                    target.classList.remove('de-drag-target');
                }
            });
        }
    };
    const itemTemplate = (data)=>/*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
            className: "doc-row",
            "data-id": data.id,
            style: {
                display: 'flex',
                alignItems: 'flex-start',
                width: '100%',
                padding: '6px 4px',
                boxSizing: 'border-box',
                gap: '8px'
            },
            children: [
                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                    style: {
                        display: 'flex',
                        flexDirection: 'column',
                        flex: 1,
                        minWidth: 0,
                        lineHeight: 1.3
                    },
                    children: [
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                            className: "doc-title",
                            title: data.text,
                            style: {
                                fontWeight: 600,
                                fontSize: '13px',
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis'
                            },
                            children: data.text
                        }),
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                            className: "doc-desc",
                            title: data.description,
                            style: {
                                fontSize: '11px',
                                color: '#6b7280',
                                marginTop: '2px',
                                display: '-webkit-box',
                                WebkitLineClamp: 2,
                                WebkitBoxOrient: 'vertical',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                wordBreak: 'break-word'
                            },
                            children: data.description
                        })
                    ]
                }),
                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_buttons__WEBPACK_IMPORTED_MODULE_8__/* .ButtonComponent */ .Qp, {
                    type: "button",
                    className: "e-de-view-btn",
                    "data-id": data.id,
                    title: "View Template",
                    "aria-label": "View Template",
                    style: {
                        marginLeft: 'auto',
                        flexShrink: 0,
                        fontWeight: 400,
                        background: 'transparent',
                        boxShadow: 'none',
                        borderColor: 'transparent',
                        borderRadius: '0px',
                        color: 'inherit',
                        fontSize: '16px',
                        padding: '2px 4px',
                        lineHeight: 1
                    },
                    children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                        className: "e-icons e-eye"
                    })
                })
            ]
        });
    const change = (args)=>{
        if (args.checked) {
            container.current.toolbarMode = 'Ribbon';
        } else {
            container.current.toolbarMode = 'Toolbar';
        }
        titleBar.showButtons(container.current.toolbarMode != 'Ribbon');
    };
    const fileMenuItemClick = (args)=>{
        if (args.item.id) {
            let sampleName = container.current.documentEditor.documentName === '' ? 'sample' : container.current.documentEditor.documentName;
            let value = args.item.id;
            switch(value){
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
    };
    const formatSave = (type)=>{
        (0,_syncfusion_ej2_popups__WEBPACK_IMPORTED_MODULE_9__/* .createSpinner */ .GF)({
            target: document.getElementById('container')
        });
        (0,_syncfusion_ej2_popups__WEBPACK_IMPORTED_MODULE_9__/* .showSpinner */ .xc)(document.getElementById('container'));
        let format = type;
        let url = container.current.documentEditor.serviceUrl + 'Export';
        let http = new XMLHttpRequest();
        http.open('POST', url);
        http.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
        http.responseType = 'blob';
        let sfdt = {
            Content: container.current.documentEditor.serialize(),
            Filename: container.current.documentEditor.documentName,
            Format: '.' + format
        };
        http.onload = ()=>{
            if (http.status === 200) {
                let responseData = http.response;
                let blobUrl = URL.createObjectURL(responseData);
                let downloadLink = document.createElement('a');
                downloadLink.href = blobUrl;
                downloadLink.download = container.current.documentEditor.documentName + '.' + format.toLowerCase();
                document.body.appendChild(downloadLink);
                (0,_syncfusion_ej2_popups__WEBPACK_IMPORTED_MODULE_9__/* .hideSpinner */ .W$)(document.getElementById('container'));
                downloadLink.click();
                document.body.removeChild(downloadLink);
                URL.revokeObjectURL(blobUrl);
            } else {
                console.error('Request failed with status:', http.status);
                (0,_syncfusion_ej2_popups__WEBPACK_IMPORTED_MODULE_9__/* .hideSpinner */ .W$)(document.getElementById('container'));
            }
        };
        http.send(JSON.stringify(sfdt));
    };
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
        className: "control-pane",
        children: [
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                className: "control-section",
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                        className: "flex-container",
                        children: [
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("label", {
                                className: "switchLabel",
                                htmlFor: "toolbarSwitch",
                                children: "Ribbon UI"
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                className: "e-message render-mode-info",
                                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                    className: "e-msg-icon render-mode-info-icon",
                                    title: "Turn OFF to switch from Ribbon to toolbar UI"
                                })
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_buttons__WEBPACK_IMPORTED_MODULE_8__/* .SwitchComponent */ .cl, {
                                cssClass: "buttonSwitch",
                                id: "toolbarSwitch",
                                change: change,
                                checked: true
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                        id: "documenteditor_titlebar",
                        className: "e-de-ctn-title"
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                        className: "col-lg-3 control-section",
                        style: {
                            paddingRight: 'inherit',
                            paddingTop: '0px',
                            paddingLeft: '5px',
                            height: '590px',
                            overflowBlock: 'auto'
                        },
                        children: [
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("h5", {
                                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("label", {
                                    style: {
                                        display: 'block',
                                        margin: '1px',
                                        paddingTop: '5px'
                                    },
                                    children: "Insert Templates by Click or Drag"
                                })
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_lists__WEBPACK_IMPORTED_MODULE_6__/* .ListViewComponent */ .vQ, {
                                id: "listView",
                                ref: listRef,
                                dataSource: templateListData,
                                cssClass: "e-de-template-list",
                                template: itemTemplate
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                        className: "col-lg-9 control-section",
                        style: {
                            display: 'block',
                            padding: '10px'
                        },
                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_documenteditor__WEBPACK_IMPORTED_MODULE_2__/* .DocumentEditorContainerComponent */ .BdB, {
                            id: "container",
                            ref: container,
                            style: {
                                display: 'block'
                            },
                            height: "590px",
                            toolbarMode: "Ribbon",
                            serviceUrl: hostUrl,
                            enableToolbar: true,
                            locale: "en-US",
                            fileMenuItems: [
                                'New',
                                'Open',
                                {
                                    text: 'Export',
                                    id: 'custom_item',
                                    iconCss: 'e-icons e-export',
                                    items: [
                                        {
                                            id: 'sfdt',
                                            text: 'Syncfusion Document Text (*.sfdt)'
                                        },
                                        {
                                            id: 'docx',
                                            text: 'Word Document (*.docx)'
                                        },
                                        {
                                            id: 'dotx',
                                            text: 'Word Template (*.dotx)'
                                        },
                                        {
                                            id: 'text',
                                            text: 'Plain Text (*.txt)'
                                        },
                                        {
                                            id: 'pdf',
                                            text: 'PDF (*.pdf)'
                                        },
                                        {
                                            id: 'html',
                                            text: 'HyperText Markup Language (*.html)'
                                        },
                                        {
                                            id: 'rtf',
                                            text: 'Rich Text Format (*.rtf)'
                                        },
                                        {
                                            id: 'md',
                                            text: 'Markdown (*.md)'
                                        },
                                        {
                                            id: 'odt',
                                            text: 'OpenDocument Text (*.odt)'
                                        },
                                        {
                                            id: 'wordml',
                                            text: 'Word XML Document (*.xml)'
                                        }
                                    ]
                                },
                                'Print'
                            ],
                            fileMenuItemClick: fileMenuItemClick
                        })
                    })
                ]
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_popups__WEBPACK_IMPORTED_MODULE_7__/* .DialogComponent */ .mq, {
                id: "defaultDialog",
                ref: dialogRef,
                visible: isDialogOpen,
                minHeight: '90%',
                width: '90%',
                height: '90%',
                isModal: true,
                open: dialogOpen.bind(undefined),
                close: dialogClose.bind(undefined),
                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                    children: [
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                            className: "e-de-ctn-title",
                            style: {
                                display: 'flow-root',
                                height: '36px',
                                paddingLeft: '15px',
                                paddingTop: '5px'
                            },
                            children: [
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("label", {
                                    style: {
                                        float: 'left',
                                        fontSize: '12px',
                                        lineHeight: '26px',
                                        fontWeight: 400,
                                        textOverflow: 'ellipsis',
                                        whiteSpace: 'pre',
                                        overflow: 'hidden',
                                        userSelect: 'none'
                                    },
                                    title: viewTemplateName,
                                    children: viewTemplateName
                                }),
                                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_buttons__WEBPACK_IMPORTED_MODULE_8__/* .ButtonComponent */ .Qp, {
                                    style: {
                                        float: 'right',
                                        fontWeight: 400,
                                        background: 'transparent',
                                        boxShadow: 'none',
                                        borderColor: 'transparent',
                                        borderRadius: '0px',
                                        color: 'inherit',
                                        fontSize: '12px'
                                    },
                                    title: "Close",
                                    ref: (btn)=>{
                                        if (btn === null || btn === void 0 ? void 0 : btn.element) {
                                            btn.element.onclick = ()=>{
                                                setDialogOpen(false);
                                            };
                                        }
                                    },
                                    children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
                                        className: "e-icons e-close"
                                    })
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                            style: {
                                "display": "block",
                                "height": "calc(100vh - 180px)"
                            },
                            children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_documenteditor__WEBPACK_IMPORTED_MODULE_2__/* .DocumentEditorContainerComponent */ .BdB, {
                                showPropertiesPane: false,
                                id: "viewContainer",
                                ref: viewContainerRef,
                                height: "100%",
                                style: {
                                    display: 'block'
                                },
                                serviceUrl: hostUrl,
                                restrictEditing: true,
                                zIndex: 3000,
                                enableToolbar: false,
                                locale: "en-US"
                            })
                        })
                    ]
                })
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                id: "action-description",
                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                    children: "This example demonstrates how to insert a selected template at the current cursor position by clicking a template item or dragging and dropping it into the DOCX Editor."
                })
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                id: "description",
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                        children: "This example showcases the template insertion capabilities of the DOCX Editor, including:"
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("strong", {
                            children: "Key Features"
                        })
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("ul", {
                        children: [
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                                children: "Insert template content at the current cursor position"
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                                children: "Drag and drop templates directly into the editor"
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                                children: "Preview templates in read-only mode"
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("strong", {
                            children: "Documentation Links"
                        })
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("ul", {
                        children: [
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                                    style: {
                                        display: 'block'
                                    },
                                    children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("a", {
                                        target: "_blank",
                                        href: "https://help.syncfusion.com/document-processing/word/word-processor/react/how-to/insert-text-in-current-position",
                                        rel: "noopener noreferrer",
                                        children: "Insert content at cursor"
                                    })
                                })
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                                    style: {
                                        display: 'block'
                                    },
                                    children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("a", {
                                        target: "_blank",
                                        href: "https://help.syncfusion.com/document-processing/word/word-processor/react/how-to/read-by-default",
                                        rel: "noopener noreferrer",
                                        children: "Open document in read only mode"
                                    })
                                })
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                                    style: {
                                        display: 'block'
                                    },
                                    children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("a", {
                                        target: "_blank",
                                        href: "https://ej2.syncfusion.com/react/documentation/api/document-editor/index-default",
                                        rel: "noopener noreferrer",
                                        children: "API Reference"
                                    })
                                })
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("p", {
                        style: {
                            display: 'block'
                        },
                        children: [
                            "Looking for the full React DOCX Editor overview, features, pricing, and documentation? Visit the",
                            ' ',
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("a", {
                                target: "_blank",
                                href: "https://www.syncfusion.com/docx-editor-sdk/react-docx-editor",
                                rel: "noopener noreferrer",
                                children: "React DOCX Editor"
                            }),
                            ' ',
                            "page."
                        ]
                    })
                ]
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("style", {
                children: "\n                    .e-de-template-list .e-list-item {\n                        height: auto !important;\n                    }\n\n                    .doc-row {\n                        display: flex;\n                        align-items: center;\n                        width: 100%;\n                    }\n\n                    .doc-title {\n                        flex: 1;\n                        overflow: hidden;\n                        text-overflow: ellipsis;\n                        white-space: nowrap;\n                    }\n\n                    .e-de-view-btn {\n                        margin-left: auto;\n                    }\n                "
            })
        ]
    });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (InsertTemplates);


/***/ }),

/***/ 8667:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  Qp: () => (/* reexport */ ButtonComponent),
  $W: () => (/* reexport */ CheckBoxComponent),
  dx: () => (/* reexport */ RadioButtonComponent),
  cl: () => (/* reexport */ SwitchComponent)
});

// UNUSED EXPORTS: BeforeChangeEventArgs, Button, CheckBox, Chip, ChipDirective, ChipList, ChipListComponent, ChipsDirective, Fab, FabComponent, FabPosition, IconPosition, LinearDirection, RadialDirection, RadialSettings, RadioButton, SmartPasteButton, SmartPasteButtonComponent, SpeedDial, SpeedDialAnimationEffect, SpeedDialAnimationSettings, SpeedDialComponent, SpeedDialItem, SpeedDialItemDirective, SpeedDialItemsDirective, SpeedDialMode, Switch, buttonObserver, classNames, createCheckBox, destroy, getTextNode, preRender, rippleMouseHandler, setHiddenInput, wrapperInitialize

// EXTERNAL MODULE: ./node_modules/next/dist/compiled/react/index.js
var react = __webpack_require__(2115);
// EXTERNAL MODULE: ./node_modules/@syncfusion/ej2-buttons/index.js + 20 modules
var ej2_buttons = __webpack_require__(9006);
// EXTERNAL MODULE: ./node_modules/@syncfusion/ej2-react-base/index.js + 6 modules
var ej2_react_base = __webpack_require__(4011);
;// ./node_modules/@syncfusion/ej2-react-buttons/src/button/button.component.js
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
 * `ButtonComponent` represents the react Button Component.
 * ```ts
 * <ButtonComponent></ButtonComponent>
 * ```
 */
var ButtonComponent = /** @class */ (function (_super) {
    __extends(ButtonComponent, _super);
    function ButtonComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.initRenderCalled = false;
        _this.checkInjectedModules = false;
        _this.statelessTemplateProps = null;
        _this.templateProps = null;
        _this.immediateRender = true;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    ButtonComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement('button', this.getDefaultAttributes(), [].concat(this.props.children, this.portals));
        }
    };
    return ButtonComponent;
}(ej2_buttons/* Button */.$n));

(0,ej2_react_base/* applyMixins */.XJ)(ButtonComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-buttons/src/button/index.js


;// ./node_modules/@syncfusion/ej2-react-buttons/src/check-box/checkbox.component.js
var checkbox_component_extends = (undefined && undefined.__extends) || (function () {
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
 * Represents the react CheckBox Component.
 * ```ts
 * <CheckBoxComponent label='Default'></CheckBoxComponent>
 * ```
 */
var CheckBoxComponent = /** @class */ (function (_super) {
    checkbox_component_extends(CheckBoxComponent, _super);
    function CheckBoxComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.initRenderCalled = false;
        _this.checkInjectedModules = false;
        _this.statelessTemplateProps = null;
        _this.templateProps = null;
        _this.immediateRender = true;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    CheckBoxComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement(react.Fragment, null, [].concat(react.createElement("input", this.getDefaultAttributes()), this.portals));
        }
    };
    return CheckBoxComponent;
}(ej2_buttons/* CheckBox */.oV));

(0,ej2_react_base/* applyMixins */.XJ)(CheckBoxComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-buttons/src/check-box/index.js


;// ./node_modules/@syncfusion/ej2-react-buttons/src/radio-button/radiobutton.component.js
var radiobutton_component_extends = (undefined && undefined.__extends) || (function () {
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
 * Represents the react RadioButton Component.
 * ```ts
 * <RadioButtonComponent label='Default'></RadioButtonComponent>
 * ```
 */
var RadioButtonComponent = /** @class */ (function (_super) {
    radiobutton_component_extends(RadioButtonComponent, _super);
    function RadioButtonComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.initRenderCalled = false;
        _this.checkInjectedModules = false;
        _this.statelessTemplateProps = null;
        _this.templateProps = null;
        _this.immediateRender = true;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    RadioButtonComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement(react.Fragment, null, [].concat(react.createElement("input", this.getDefaultAttributes()), this.portals));
        }
    };
    return RadioButtonComponent;
}(ej2_buttons/* RadioButton */.a));

(0,ej2_react_base/* applyMixins */.XJ)(RadioButtonComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-buttons/src/radio-button/index.js


;// ./node_modules/@syncfusion/ej2-react-buttons/src/switch/switch.component.js
var switch_component_extends = (undefined && undefined.__extends) || (function () {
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
 * Represents the react Switch Component.
 * ```ts
 * <SwitchComponent></SwitchComponent>
 * ```
 */
var SwitchComponent = /** @class */ (function (_super) {
    switch_component_extends(SwitchComponent, _super);
    function SwitchComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.initRenderCalled = false;
        _this.checkInjectedModules = false;
        _this.statelessTemplateProps = null;
        _this.templateProps = null;
        _this.immediateRender = true;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    SwitchComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement(react.Fragment, null, [].concat(react.createElement("input", this.getDefaultAttributes()), this.portals));
        }
    };
    return SwitchComponent;
}(ej2_buttons/* Switch */.dO));

(0,ej2_react_base/* applyMixins */.XJ)(SwitchComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-buttons/src/switch/index.js


;// ./node_modules/@syncfusion/ej2-react-buttons/src/chips/chips-directive.js
var chips_directive_extends = (undefined && undefined.__extends) || (function () {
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
 * `ChipDirective` directive represent a chip of the React ChipList.
 * ```html
 * <ChipListComponent>
 *   <ChipsDirective>
 *    <ChipDirective text='chip1'></ChipDirective>
 *    <ChipDirective text='chip2'></ChipDirective>
 *   </ChipsDirective>
 * </ChipListComponent>
 * ```
 */
var ChipDirective = /** @class */ (function (_super) {
    chips_directive_extends(ChipDirective, _super);
    function ChipDirective() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    ChipDirective.moduleName = 'chip';
    return ChipDirective;
}(ej2_react_base/* ComplexBase */.qL));

var ChipsDirective = /** @class */ (function (_super) {
    chips_directive_extends(ChipsDirective, _super);
    function ChipsDirective() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    ChipsDirective.propertyName = 'chips';
    ChipsDirective.moduleName = 'chips';
    return ChipsDirective;
}(ej2_react_base/* ComplexBase */.qL));


;// ./node_modules/@syncfusion/ej2-react-buttons/src/chips/chiplist.component.js
var chiplist_component_extends = (undefined && undefined.__extends) || (function () {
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
 * Represents the Essential JS 2 React ChipList Component.
 * ```ts
 * <ChipListComponent></ChipListComponent>
 * ```
 */
var ChipListComponent = /** @class */ (function (_super) {
    chiplist_component_extends(ChipListComponent, _super);
    function ChipListComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.initRenderCalled = false;
        _this.checkInjectedModules = false;
        _this.directivekeys = { 'chips': 'chip' };
        _this.statelessTemplateProps = null;
        _this.templateProps = null;
        _this.immediateRender = false;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    ChipListComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement('div', this.getDefaultAttributes(), [].concat(this.props.children, this.portals));
        }
    };
    return ChipListComponent;
}(ej2_buttons/* ChipList */.nK));

(0,ej2_react_base/* applyMixins */.XJ)(ChipListComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-buttons/src/chips/index.js



;// ./node_modules/@syncfusion/ej2-react-buttons/src/floating-action-button/fab.component.js
var fab_component_extends = (undefined && undefined.__extends) || (function () {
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
 * `FabComponent` represents the react Fab Component.
 * ```ts
 * <FabComponent></FabComponent>
 * ```
 */
var FabComponent = /** @class */ (function (_super) {
    fab_component_extends(FabComponent, _super);
    function FabComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.initRenderCalled = false;
        _this.checkInjectedModules = false;
        _this.statelessTemplateProps = null;
        _this.templateProps = null;
        _this.immediateRender = true;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    FabComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement('button', this.getDefaultAttributes(), [].concat(this.props.children, this.portals));
        }
    };
    return FabComponent;
}(ej2_buttons/* Fab */.sK));

(0,ej2_react_base/* applyMixins */.XJ)(FabComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-buttons/src/floating-action-button/index.js


;// ./node_modules/@syncfusion/ej2-react-buttons/src/speed-dial/items-directive.js
var items_directive_extends = (undefined && undefined.__extends) || (function () {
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
 * `SpeedDialItemDirective` represent a item of the React SpeedDial.
 * It must be contained in a SpeedDial component(`SpeedDialComponent`).
 * ```tsx
 * <SpeedDialComponent>
 *   <SpeedDialItemsDirective>
 *    <SpeedDialItemDirective text='Cut'></SpeedDialItemDirective>
 *    <SpeedDialItemDirective text='Copy'></SpeedDialItemDirective>
 *   <SpeedDialItemsDirective>
 * </SpeedDialComponent>
 * ```
 */
var SpeedDialItemDirective = /** @class */ (function (_super) {
    items_directive_extends(SpeedDialItemDirective, _super);
    function SpeedDialItemDirective() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    SpeedDialItemDirective.moduleName = 'speedDialItem';
    return SpeedDialItemDirective;
}(ej2_react_base/* ComplexBase */.qL));

var SpeedDialItemsDirective = /** @class */ (function (_super) {
    items_directive_extends(SpeedDialItemsDirective, _super);
    function SpeedDialItemsDirective() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    SpeedDialItemsDirective.propertyName = 'items';
    SpeedDialItemsDirective.moduleName = 'speedDialItems';
    return SpeedDialItemsDirective;
}(ej2_react_base/* ComplexBase */.qL));


;// ./node_modules/@syncfusion/ej2-react-buttons/src/speed-dial/speeddial.component.js
var speeddial_component_extends = (undefined && undefined.__extends) || (function () {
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
 * `SpeedDialComponent` represents the react SpeedDial Component.
 * ```ts
 * <SpeedDialComponent content='Edit'></SpeedDialComponent>
 * ```
 */
var SpeedDialComponent = /** @class */ (function (_super) {
    speeddial_component_extends(SpeedDialComponent, _super);
    function SpeedDialComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.initRenderCalled = false;
        _this.checkInjectedModules = false;
        _this.directivekeys = { 'speedDialItems': 'speedDialItem' };
        _this.statelessTemplateProps = null;
        _this.templateProps = null;
        _this.immediateRender = false;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    SpeedDialComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement('button', this.getDefaultAttributes(), [].concat(this.props.children, this.portals));
        }
    };
    return SpeedDialComponent;
}(ej2_buttons/* SpeedDial */.gO));

(0,ej2_react_base/* applyMixins */.XJ)(SpeedDialComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-buttons/src/speed-dial/index.js



;// ./node_modules/@syncfusion/ej2-react-buttons/src/smart-paste-button/smartpastebutton.component.js
var smartpastebutton_component_extends = (undefined && undefined.__extends) || (function () {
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
 * `SmartPasteButtonComponent` represents the react Smart Paste Button Component.
 * ```html
 * <SmartPasteButtonComponent>Smart paste</SmartPasteButtonComponent>
 * ```
 */
var SmartPasteButtonComponent = /** @class */ (function (_super) {
    smartpastebutton_component_extends(SmartPasteButtonComponent, _super);
    function SmartPasteButtonComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.initRenderCalled = false;
        _this.checkInjectedModules = false;
        _this.statelessTemplateProps = null;
        _this.templateProps = null;
        _this.immediateRender = true;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    SmartPasteButtonComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement('button', this.getDefaultAttributes(), [].concat(this.props.children, this.portals));
        }
    };
    return SmartPasteButtonComponent;
}(ej2_buttons/* SmartPasteButton */.J4));

(0,ej2_react_base/* applyMixins */.XJ)(SmartPasteButtonComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-buttons/src/smart-paste-button/index.js


;// ./node_modules/@syncfusion/ej2-react-buttons/src/index.js










;// ./node_modules/@syncfusion/ej2-react-buttons/index.js
/**
 * index
 */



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
/******/ __webpack_require__.O(0, [9858,8120,6676,8763,4176,3958,9770,7717,2704,6188,4666,5508,3940,7619,8566,9744,629,5343,3978,1388,3070,41,2675,6143,4865,8441,1684,7358], () => (__webpack_exec__(14)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ _N_E = __webpack_exports__;
/******/ }
]);