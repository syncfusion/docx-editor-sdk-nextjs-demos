(self["webpackChunk_N_E"] = self["webpackChunk_N_E"] || []).push([[4227],{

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

/***/ 3161:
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
/* harmony import */ var _syncfusion_ej2_react_buttons__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(8667);
/* harmony import */ var _syncfusion_ej2_popups__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(7995);
/* harmony import */ var _default_component_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(9747);
/* harmony import */ var _default_component_css__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_default_component_css__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var _data__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(4865);
/* __next_internal_client_entry_do_not_use__ default auto */ 







// Inject required modules
_syncfusion_ej2_react_documenteditor__WEBPACK_IMPORTED_MODULE_2__/* .DocumentEditorContainerComponent */ .BdB.Inject(_syncfusion_ej2_react_documenteditor__WEBPACK_IMPORTED_MODULE_2__/* .Toolbar */ .M7E, _syncfusion_ej2_react_documenteditor__WEBPACK_IMPORTED_MODULE_2__/* .Ribbon */ .fHD);
const RibbonCustomization = ()=>{
    (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(()=>{
        rendereComplete();
    }, []);
    let hostUrl = "https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/";
    let containerRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
    let titleBar;
    // Refs for checkboxes
    const showHomeTabCheckBoxRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
    const showClipboardCheckBoxRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
    const showItemCheckBoxRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
    const enableItemCheckBoxRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
    const onLoadDefault = ()=>{
        containerRef.current.documentEditor.open(JSON.stringify(_data__WEBPACK_IMPORTED_MODULE_7__/* .defaultDocument */ .PW));
        containerRef.current.documentEditor.documentName = "Ribbon Customization";
        titleBar.updateDocumentTitle();
        containerRef.current.documentChange = ()=>{
            titleBar.updateDocumentTitle();
            containerRef.current.documentEditor.focusIn();
        };
    };
    const rendereComplete = ()=>{
        window.onbeforeunload = function() {
            return "Want to save your changes?";
        };
        containerRef.current.documentEditor.pageOutline = "#E0E0E0";
        containerRef.current.documentEditor.acceptTab = true;
        containerRef.current.documentEditor.resize();
        titleBar = new _title_bar__WEBPACK_IMPORTED_MODULE_3__/* .TitleBar */ .c(document.getElementById("documenteditor_titlebar"), containerRef.current.documentEditor, true);
        onLoadDefault();
        titleBar.showButtons(false);
    };
    // Home tab visibility change handler
    const homeTabChange = (args)=>{
        // Show/hide the Home tab
        containerRef.current.ribbon.showTab('Home', args.checked);
    };
    // Clipboard group visibility change handler
    const clipboardGroupChange = (args)=>{
        // Show/hide the Clipboard group in Home tab
        containerRef.current.ribbon.showGroup({
            tabId: 'Home',
            index: 1
        }, args.checked);
    };
    // Bold & Italic items visibility change handler
    const itemVisibilityChange = (args)=>{
        // Show/hide Bold & Italic items in Home tab
        containerRef.current.ribbon.showItems({
            tabId: 'Home',
            groupIndex: 2,
            itemIndexes: [
                5,
                6
            ]
        }, args.checked);
    };
    // Underline item enable/disable handler
    const itemEnableChange = (args)=>{
        // Enable/disable Underline item in Home tab
        containerRef.current.ribbon.enableItems({
            tabId: 'Home',
            groupIndex: 2,
            itemIndexes: [
                7
            ]
        }, args.checked);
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
        (0,_syncfusion_ej2_popups__WEBPACK_IMPORTED_MODULE_5__/* .createSpinner */ .GF)({
            target: document.getElementById('container')
        });
        (0,_syncfusion_ej2_popups__WEBPACK_IMPORTED_MODULE_5__/* .showSpinner */ .xc)(document.getElementById('container'));
        let format = type;
        let url = containerRef.current.documentEditor.serviceUrl + 'Export';
        let http = new XMLHttpRequest();
        http.open('POST', url);
        http.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
        http.responseType = 'blob';
        let sfdt = {
            Content: containerRef.current.documentEditor.serialize(),
            Filename: containerRef.current.documentEditor.documentName,
            Format: '.' + format
        };
        http.onload = ()=>{
            if (http.status === 200) {
                let responseData = http.response;
                let blobUrl = URL.createObjectURL(responseData);
                let downloadLink = document.createElement('a');
                downloadLink.href = blobUrl;
                downloadLink.download = containerRef.current.documentEditor.documentName + '.' + format.toLowerCase();
                document.body.appendChild(downloadLink);
                (0,_syncfusion_ej2_popups__WEBPACK_IMPORTED_MODULE_5__/* .hideSpinner */ .W$)(document.getElementById('container'));
                downloadLink.click();
                document.body.removeChild(downloadLink);
                URL.revokeObjectURL(blobUrl);
            } else {
                console.error('Request failed with status:', http.status);
                (0,_syncfusion_ej2_popups__WEBPACK_IMPORTED_MODULE_5__/* .hideSpinner */ .W$)(document.getElementById('container'));
            }
        };
        http.send(JSON.stringify(sfdt));
    };
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
        className: "control-pane",
        children: [
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                className: "col-lg-9 control-section",
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                        id: "documenteditor_titlebar",
                        className: "e-de-ctn-title"
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                        id: "documenteditor_container_body",
                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_documenteditor__WEBPACK_IMPORTED_MODULE_2__/* .DocumentEditorContainerComponent */ .BdB, {
                            id: "container",
                            ref: containerRef,
                            style: {
                                'display': 'block'
                            },
                            height: '590px',
                            serviceUrl: hostUrl,
                            enableToolbar: true,
                            toolbarMode: 'Ribbon',
                            ribbonLayout: 'Classic',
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
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                className: "col-lg-3 property-section",
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                        className: "property-panel-header",
                        children: "Customize Ribbon"
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                        className: "content-wrapper",
                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_buttons__WEBPACK_IMPORTED_MODULE_4__/* .CheckBoxComponent */ .$W, {
                            id: "showHomeTab",
                            title: "Show/Hide the Home tab",
                            ref: showHomeTabCheckBoxRef,
                            label: "Show/Hide Home Tab",
                            checked: true,
                            change: homeTabChange
                        })
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("br", {}),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                        className: "content-wrapper",
                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_buttons__WEBPACK_IMPORTED_MODULE_4__/* .CheckBoxComponent */ .$W, {
                            id: "showClipboard",
                            title: "Show/Hide the Clipboard group in Home tab",
                            ref: showClipboardCheckBoxRef,
                            label: "Show/Hide Clipboard Group",
                            checked: true,
                            change: clipboardGroupChange
                        })
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("br", {}),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                        className: "content-wrapper",
                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_buttons__WEBPACK_IMPORTED_MODULE_4__/* .CheckBoxComponent */ .$W, {
                            id: "showItem",
                            title: "Show/Hide the items in Insert Tab",
                            ref: showItemCheckBoxRef,
                            label: "Show/Hide Bold & Italic Items",
                            checked: true,
                            change: itemVisibilityChange
                        })
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("br", {}),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                        className: "content-wrapper",
                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_buttons__WEBPACK_IMPORTED_MODULE_4__/* .CheckBoxComponent */ .$W, {
                            id: "enableItem",
                            title: "Enable/Disable the items in Insert Tab",
                            ref: enableItemCheckBoxRef,
                            label: "Enable/Disable Underline Item",
                            checked: true,
                            change: itemEnableChange
                        })
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("br", {})
                ]
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                id: "action-description",
                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                    children: "The Ribbon UI in the Document Editor supports extensive customization, allowing you to personalize the built-in tabs, groups, and items to suit your application's requirements. This example demonstrates how to customize the ribbon in the Document Editor by showing or hiding tabs, groups, and items."
                })
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                id: "description",
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                        children: "The Document Editor Ribbon UI allows you to:"
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("ul", {
                        children: [
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                                children: "Personalize built-in tabs, groups, and items"
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                                children: "Modify predefined file menu options"
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                                children: "Add a customized backstage menu (automatically hides the default file menu)"
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                                children: "Show/hide existing ribbon tabs like Home tab or Insert tab"
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                                children: "Show/hide existing groups and items within groups"
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                                children: "Enable/disable specific items in groups"
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                                children: "Create new custom tabs, groups within existing tabs, and items within existing groups"
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("p", {
                        style: {
                            'display': 'block'
                        },
                        children: [
                            "Explore complete customization options in our",
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("a", {
                                target: "_blank",
                                href: "https://help.syncfusion.com/document-processing/word/word-processor/react/ribbon/",
                                children: "ribbon customization documentation"
                            }),
                            "."
                        ]
                    })
                ]
            })
        ]
    });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (RibbonCustomization);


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

/***/ 9581:
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {

Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 3161));


/***/ }),

/***/ 9747:
/***/ (() => {

// extracted by mini-css-extract-plugin

/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, [9858,8120,6676,8763,4176,3958,9770,7717,2704,6188,4666,5508,3940,7619,8566,9744,629,5343,3978,1388,3070,41,2675,6143,4865,8441,1684,7358], () => (__webpack_exec__(9581)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ _N_E = __webpack_exports__;
/******/ }
]);