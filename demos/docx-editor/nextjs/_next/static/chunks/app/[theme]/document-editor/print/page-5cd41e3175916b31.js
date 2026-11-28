(self["webpackChunk_N_E"] = self["webpackChunk_N_E"] || []).push([[7190],{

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

/***/ 6209:
/***/ (() => {

// extracted by mini-css-extract-plugin

/***/ }),

/***/ 7754:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ page)
});

// EXTERNAL MODULE: ./node_modules/next/dist/compiled/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(5155);
// EXTERNAL MODULE: ./node_modules/next/dist/compiled/react/index.js
var react = __webpack_require__(2115);
// EXTERNAL MODULE: ./node_modules/@syncfusion/ej2-react-documenteditor/index.js + 111 modules
var ej2_react_documenteditor = __webpack_require__(5779);
// EXTERNAL MODULE: ./node_modules/@syncfusion/ej2-react-popups/index.js + 6 modules
var ej2_react_popups = __webpack_require__(8888);
// EXTERNAL MODULE: ./node_modules/@syncfusion/ej2-react-inputs/index.js + 26 modules
var ej2_react_inputs = __webpack_require__(9449);
;// ./src/app/[theme]/document-editor/document-loader.ts
/**
 * Document editor - Document loader
 */ class DocumentLoader {
    loadFile(path) {
        let baseUrl = this.hostUrl + 'import';
        let httpRequest = new XMLHttpRequest();
        httpRequest.open('POST', baseUrl, true);
        let waitingPopUp = document.getElementById('waiting-popup');
        let inActiveDiv = document.getElementById('popup-overlay');
        this.documentEditor.isReadOnly = true;
        waitingPopUp.style.display = 'block';
        inActiveDiv.style.display = 'block';
        httpRequest.onreadystatechange = ()=>{
            if (httpRequest.readyState === 4) {
                if (httpRequest.status === 200 || httpRequest.status === 304) {
                    this.documentEditor.open(httpRequest.responseText);
                    waitingPopUp.style.display = 'none';
                    inActiveDiv.style.display = 'none';
                } else {
                    waitingPopUp.style.display = 'none';
                    inActiveDiv.style.display = 'none';
                    console.error(httpRequest.response);
                }
            }
        };
        let formData = new FormData();
        formData.append('files', path);
        this.documentEditor.documentName = path.name.substr(0, path.name.lastIndexOf('.'));
        httpRequest.send(formData);
    }
    destroy() {
        this.documentEditor = undefined;
        this.hostUrl = undefined;
    }
    constructor(documentEditor){
        this.hostUrl = 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/';
        this.documentEditor = undefined;
        this.documentEditor = documentEditor;
    }
}

// EXTERNAL MODULE: ./src/app/[theme]/document-editor/title-bar.ts
var title_bar = __webpack_require__(1557);
// EXTERNAL MODULE: ./src/app/[theme]/document-editor/data.ts
var data = __webpack_require__(4865);
// EXTERNAL MODULE: ./node_modules/@syncfusion/ej2-base/index.js + 32 modules
var ej2_base = __webpack_require__(6717);
// EXTERNAL MODULE: ./node_modules/@syncfusion/ej2-splitbuttons/index.js + 11 modules
var ej2_splitbuttons = __webpack_require__(3880);
;// ./src/app/[theme]/document-editor/status-bar.ts


/**
 * Represents document editor status bar.
 */ class StatusBar {
    get editorPageCount() {
        return this.documentEditor.pageCount;
    }
    constructor(parentElement, docEditor){
        this.startPage = 1;
        this.initializeStatusBar = ()=>{
            let label = (0,ej2_base/* createElement */.n)('label', {
                styles: 'margin-top: 6px;margin-right: 2px'
            });
            label.textContent = 'Page ';
            this.statusBarDiv.appendChild(label);
            // tslint:disable-next-line:max-line-length
            this.pageNumberLabel = (0,ej2_base/* createElement */.n)('label', {
                id: 'documenteditor_page_no',
                styles: 'text-transform:capitalize;white-space:pre;overflow:hidden;user-select:none;cursor:text;height:17px;max-width:150px'
            });
            this.editablePageNumber = (0,ej2_base/* createElement */.n)('div', {
                id: 'editablePageNumber',
                styles: 'border: 1px solid #F1F1F1;display: inline-flex;height: 17px;padding: 0px 4px;',
                className: 'single-line e-de-pagenumber-text'
            });
            this.editablePageNumber.appendChild(this.pageNumberLabel);
            this.updatePageNumber();
            this.statusBarDiv.appendChild(this.editablePageNumber);
            this.editablePageNumber.setAttribute('title', 'The current page number in the document. Click or tap to navigate specific page.');
            // tslint:disable-next-line:max-line-length
            let label1 = (0,ej2_base/* createElement */.n)('label', {
                styles: 'margin-left:2px;letter-spacing: 1.05px;'
            });
            label1.textContent = 'of';
            this.statusBarDiv.appendChild(label1);
            // tslint:disable-next-line:max-line-length
            this.pageCount = (0,ej2_base/* createElement */.n)('label', {
                id: 'documenteditor_pagecount',
                styles: 'margin-left:6px;letter-spacing: 1.05px;'
            });
            this.statusBarDiv.appendChild(this.pageCount);
            this.updatePageCount();
            let zoomBtn = (0,ej2_base/* createElement */.n)('button', {
                id: 'documenteditor-zoom',
                // tslint:disable-next-line:max-line-length
                className: 'e-de-print-statusbar'
            });
            this.statusBarDiv.appendChild(zoomBtn);
            zoomBtn.setAttribute('title', 'Zoom level. Click or tap to open the Zoom options.');
            let items = [
                {
                    text: '200%'
                },
                {
                    text: '175%'
                },
                {
                    text: '150%'
                },
                {
                    text: '125%'
                },
                {
                    text: '100%'
                },
                {
                    text: '75%'
                },
                {
                    text: '50%'
                },
                {
                    text: '25%'
                },
                {
                    separator: true
                },
                {
                    text: 'Fit one page'
                },
                {
                    text: 'Fit page width'
                }
            ];
            this.zoom = new ej2_splitbuttons/* DropDownButton */.QF({
                content: '100%',
                items: items,
                select: this.onZoom
            }, zoomBtn);
        };
        this.onZoom = (args)=>{
            this.setZoomValue(args.item.text);
            this.updateZoomContent();
        };
        this.updateZoomContent = ()=>{
            this.zoom.content = Math.round(this.documentEditor.zoomFactor * 100) + '%';
        };
        this.setZoomValue = (text)=>{
            if (text.match('Fit one page')) {
                this.documentEditor.fitPage('FitOnePage');
            } else if (text.match('Fit page width')) {
                this.documentEditor.fitPage('FitPageWidth');
            } else {
                this.documentEditor.zoomFactor = parseInt(text, 0) / 100;
            }
        };
        /**
     * Updates page count.
     */ this.updatePageCount = ()=>{
            this.pageCount.textContent = this.editorPageCount.toString();
        };
        /**
     * Updates page number.
     */ this.updatePageNumber = ()=>{
            this.pageNumberLabel.textContent = this.startPage.toString();
        };
        this.updatePageNumberOnViewChange = (args)=>{
            if (this.documentEditor.selection && this.documentEditor.selection.startPage >= args.startPage && this.documentEditor.selection.startPage <= args.endPage) {
                this.startPage = this.documentEditor.selection.startPage;
            } else {
                this.startPage = args.startPage;
            }
            this.updatePageNumber();
        };
        this.wireEvents = ()=>{
            this.editablePageNumber.addEventListener('keydown', (e)=>{
                if (e.which === 13) {
                    e.preventDefault();
                    let pageNumber = parseInt(this.editablePageNumber.textContent, 0);
                    if (pageNumber > this.editorPageCount) {
                        this.updatePageNumber();
                    } else {
                        if (this.documentEditor.selection) {
                            this.documentEditor.selection.goToPage(pageNumber);
                        } else {
                            this.documentEditor.scrollToPage(pageNumber);
                        }
                    }
                    this.editablePageNumber.contentEditable = 'false';
                    if (this.editablePageNumber.textContent === '') {
                        this.updatePageNumber();
                    }
                }
                if (e.which > 64) {
                    e.preventDefault();
                }
            });
            this.editablePageNumber.addEventListener('blur', ()=>{
                if (this.editablePageNumber.textContent === '' || parseInt(this.editablePageNumber.textContent, 0) > this.editorPageCount) {
                    this.updatePageNumber();
                }
                this.editablePageNumber.contentEditable = 'false';
            });
            this.editablePageNumber.addEventListener('click', ()=>{
                this.updateDocumentEditorPageNumber();
            });
        };
        this.updateDocumentEditorPageNumber = ()=>{
            this.editablePageNumber.contentEditable = 'true';
            this.editablePageNumber.focus();
            window.getSelection().selectAllChildren(this.editablePageNumber);
        };
        this.statusBarDiv = parentElement;
        this.documentEditor = docEditor;
        this.initializeStatusBar();
        this.wireEvents();
    }
}

// EXTERNAL MODULE: ./src/app/[theme]/document-editor/print.component.css
var print_component = __webpack_require__(6209);
;// ./src/app/[theme]/document-editor/print/page.tsx
/* __next_internal_client_entry_do_not_use__ default auto */ 









ej2_react_documenteditor/* DocumentEditorComponent */.iGR.Inject(ej2_react_documenteditor/* Print */.aSL);
// tslint:disable:max-line-length
const PrintView = ()=>{
    (0,react.useEffect)(()=>{
        rendereComplete();
    }, []);
    let documenteditor = (0,react.useRef)(null);
    let containerPanel;
    let titleBar;
    let statusBar;
    let documentLoader;
    const onPixelRatioChange = (args)=>{
        documenteditor.current.documentEditorSettings.printDevicePixelRatio = args.value;
    };
    const onFileChange = (args)=>{
        if (args.target.files[0]) {
            let path = args.target.files[0];
            if (path.name.substr(path.name.lastIndexOf(".")) === ".sfdt") {
                let fileReader = new FileReader();
                fileReader.onload = (e)=>{
                    let contents = e.target.result;
                    documenteditor.current.open(contents);
                };
                fileReader.readAsText(path);
                documenteditor.current.documentName = path.name.substr(0, path.name.lastIndexOf("."));
            } else {
                documentLoader.loadFile(path);
            }
        }
        event.preventDefault();
    };
    const onLoadDefault = ()=>{
        let waitingPopUp = document.getElementById("waiting-popup");
        let overlay = document.getElementById("popup-overlay");
        documenteditor.current.open(JSON.stringify(data/* weblayout */.W9));
        documenteditor.current.documentName = "Print";
        waitingPopUp.style.display = "none";
        overlay.style.display = "none";
    };
    const updateContainerSize = ()=>{
        let titleBarDiv = document.getElementById("documenteditor_titlebar");
        let statusBarDiv = document.getElementById("documenteditor_statusbar");
        if (containerPanel && titleBarDiv && statusBarDiv) {
            var height = window.innerHeight - (titleBarDiv.offsetHeight + statusBarDiv.offsetHeight) + "px";
            containerPanel.style.height = height;
            documenteditor.current.height = height;
        }
    };
    const applyPageCountAndDocumentTitle = ()=>{
        //Sets Document name.
        titleBar.updateDocumentTitle();
        statusBar.updatePageCount();
    };
    const onViewChange = (args)=>{
        statusBar.updatePageNumberOnViewChange(args);
    };
    const rendereComplete = ()=>{
        containerPanel = document.getElementById("documenteditor_container_panel");
        documenteditor.current.pageOutline = "#E0E0E0";
        documenteditor.current.resize();
        documenteditor.current.documentEditorSettings.printDevicePixelRatio = 2;
        documentLoader = new DocumentLoader(documenteditor.current);
        onLoadDefault();
        documenteditor.current.viewChange = (e)=>{
            onViewChange(e);
        };
        documenteditor.current.documentChange = ()=>{
            applyPageCountAndDocumentTitle();
        };
        titleBar = new title_bar/* TitleBar */.c(document.getElementById("documenteditor_titlebar"), documenteditor.current, false);
        statusBar = new StatusBar(document.getElementById("documenteditor_statusbar"), documenteditor.current);
        applyPageCountAndDocumentTitle();
        document.getElementById("uploadfileButton").addEventListener("change", onFileChange);
        document.getElementById("uploadfileButton").setAttribute("accept", ".doc,.docx,.rtf,.txt,.sfdt");
        documenteditor.current.zoomFactorChange = ()=>{
            statusBar.updateZoomContent();
        };
    };
    return /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
        className: "control-pane",
        children: [
            /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                className: "col-lg-8 control-section",
                children: [
                    /*#__PURE__*/ (0,jsx_runtime.jsx)("input", {
                        type: "file",
                        id: "uploadfileButton",
                        style: {
                            position: "fixed",
                            left: "-100em"
                        }
                    }),
                    /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                        id: "panel",
                        children: [
                            /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                                id: "documenteditor_titlebar",
                                className: "e-de-ctn-title"
                            }),
                            /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                                id: "documenteditor_container_panel",
                                style: {
                                    position: "relative"
                                },
                                children: /*#__PURE__*/ (0,jsx_runtime.jsx)(ej2_react_documenteditor/* DocumentEditorComponent */.iGR, {
                                    id: "container",
                                    ref: documenteditor,
                                    height: "590px",
                                    enablePrint: true
                                })
                            }),
                            /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                                id: "documenteditor_statusbar"
                            }),
                            /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                                className: "overlay",
                                id: "popup-overlay",
                                style: {
                                    display: "block"
                                }
                            }),
                            /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                                id: "waiting-popup",
                                children: /*#__PURE__*/ (0,jsx_runtime.jsx)("svg", {
                                    className: "circular",
                                    height: "40",
                                    width: "40",
                                    children: /*#__PURE__*/ (0,jsx_runtime.jsx)("circle", {
                                        className: "circle-path",
                                        cx: "25",
                                        cy: "25",
                                        r: "20",
                                        fill: "none",
                                        strokeWidth: "6",
                                        strokeMiterlimit: "10"
                                    })
                                })
                            })
                        ]
                    })
                ]
            }),
            /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                className: "col-lg-4 property-section",
                children: [
                    /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                        style: {
                            paddingTop: "20px"
                        },
                        children: /*#__PURE__*/ (0,jsx_runtime.jsx)("b", {
                            children: "Document Editor settings"
                        })
                    }),
                    /*#__PURE__*/ (0,jsx_runtime.jsx)("table", {
                        style: {
                            marginTop: "10px",
                            marginBottom: "30px"
                        },
                        children: /*#__PURE__*/ (0,jsx_runtime.jsx)("tbody", {
                            children: /*#__PURE__*/ (0,jsx_runtime.jsxs)("tr", {
                                children: [
                                    /*#__PURE__*/ (0,jsx_runtime.jsx)("td", {
                                        style: {
                                            width: "50%"
                                        },
                                        children: /*#__PURE__*/ (0,jsx_runtime.jsx)("span", {
                                            style: {
                                                paddingRight: "10px"
                                            },
                                            children: "Device pixel ratio:"
                                        })
                                    }),
                                    /*#__PURE__*/ (0,jsx_runtime.jsx)("td", {
                                        style: {
                                            width: "50%"
                                        },
                                        children: /*#__PURE__*/ (0,jsx_runtime.jsx)(ej2_react_popups/* TooltipComponent */.b6, {
                                            target: "#printNumeric",
                                            content: "Specifies the device pixel ratio for the image generated while printing the document.",
                                            children: /*#__PURE__*/ (0,jsx_runtime.jsx)(ej2_react_inputs/* NumericTextBoxComponent */.Jh, {
                                                id: "printNumeric",
                                                width: "120px",
                                                value: 2,
                                                min: 1,
                                                max: 10,
                                                step: 0.5,
                                                format: "n",
                                                decimals: 1,
                                                change: onPixelRatioChange.bind(undefined)
                                            })
                                        })
                                    })
                                ]
                            })
                        })
                    })
                ]
            }),
            /*#__PURE__*/ (0,jsx_runtime.jsx)("div", {
                id: "action-description",
                children: /*#__PURE__*/ (0,jsx_runtime.jsx)("p", {
                    children: "This sample demonstrates how to view and print Word documents online using document editor."
                })
            }),
            /*#__PURE__*/ (0,jsx_runtime.jsxs)("div", {
                id: "description",
                children: [
                    /*#__PURE__*/ (0,jsx_runtime.jsx)("p", {
                        children: "In this example, document editor is defined as lightweight by injecting only the modules that are necessary for opening and printing Word documents."
                    }),
                    /*#__PURE__*/ (0,jsx_runtime.jsxs)("p", {
                        style: {
                            display: "block"
                        },
                        children: [
                            " ",
                            "Document editor provides the following document viewing features:"
                        ]
                    }),
                    /*#__PURE__*/ (0,jsx_runtime.jsxs)("ul", {
                        children: [
                            /*#__PURE__*/ (0,jsx_runtime.jsx)("li", {
                                children: "Open Word documents with document elements like text, images, hyperlinks, tables, bookmarks, page numbers, tables of contents, headers, and footers."
                            }),
                            /*#__PURE__*/ (0,jsx_runtime.jsx)("li", {
                                children: "Scroll or navigate to specific pages."
                            }),
                            /*#__PURE__*/ (0,jsx_runtime.jsx)("li", {
                                children: "Print Word documents in required quality by using your own device pixel ratio."
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0,jsx_runtime.jsxs)("p", {
                        style: {
                            display: "block"
                        },
                        children: [
                            " ",
                            "More information about the document editor features can be found in this",
                            " ",
                            /*#__PURE__*/ (0,jsx_runtime.jsx)("a", {
                                target: "_blank",
                                href: "https://help.syncfusion.com/document-processing/word/word-processor/react/print/",
                                children: "documentation section."
                            })
                        ]
                    })
                ]
            })
        ]
    });
};
/* harmony default export */ const page = (PrintView);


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

/***/ 9274:
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {

Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 7754));


/***/ }),

/***/ 9449:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  Jh: () => (/* reexport */ NumericTextBoxComponent),
  OV: () => (/* reexport */ TextBoxComponent)
});

// UNUSED EXPORTS: AsyncSettings, ButtonSettings, ButtonsProps, ChatMessageRole, ColorPicker, ColorPickerComponent, ColorRangeData, ErrorOption, FilesDirective, FilesProp, FormValidator, Input, LabelPosition, LimitData, MaskUndo, MaskedTextBox, MaskedTextBoxComponent, NumericTextBox, OtpInput, OtpInputComponent, OtpInputStyle, OtpInputType, PrecisionType, Rating, RatingComponent, Signature, SignatureBase, SignatureComponent, Slider, SliderComponent, SmartTextArea, SmartTextAreaComponent, SpeechToText, SpeechToTextComponent, SpeechToTextState, TEXTBOX_FOCUS, TextArea, TextAreaComponent, TextBox, TextTransform, TicksData, TooltipData, TooltipSettings, UploadedFilesDirective, Uploader, UploaderComponent, applyMask, bindClearEvent, containerAttributes, createMask, escapeRegExp, getMaskedVal, getVal, maskInput, maskInputBlurHandler, maskInputDropHandler, maskInputFocusHandler, maskInputMouseDownHandler, maskInputMouseUpHandler, mobileRemoveFunction, regex, regularExpressions, setElementValue, setMaskValue, strippedValue, triggerFocus, unstrippedValue, unwireEvents, wireEvents

// EXTERNAL MODULE: ./node_modules/next/dist/compiled/react/index.js
var react = __webpack_require__(2115);
// EXTERNAL MODULE: ./node_modules/@syncfusion/ej2-inputs/index.js + 34 modules
var ej2_inputs = __webpack_require__(8567);
// EXTERNAL MODULE: ./node_modules/@syncfusion/ej2-react-base/index.js + 6 modules
var ej2_react_base = __webpack_require__(4011);
;// ./node_modules/@syncfusion/ej2-react-inputs/src/textbox/textbox.component.js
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
 * Represents the React TextBox Component
 * ```html
 * <TextBox value={value}></TextBox>
 * ```
 */
var TextBoxComponent = /** @class */ (function (_super) {
    __extends(TextBoxComponent, _super);
    function TextBoxComponent(props) {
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
    TextBoxComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement(react.Fragment, null, [].concat(react.createElement("input", this.getDefaultAttributes()), this.portals));
        }
    };
    return TextBoxComponent;
}(ej2_inputs/* TextBox */.fI));

(0,ej2_react_base/* applyMixins */.XJ)(TextBoxComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-inputs/src/textbox/index.js


;// ./node_modules/@syncfusion/ej2-react-inputs/src/textarea/textarea.component.js
var textarea_component_extends = (undefined && undefined.__extends) || (function () {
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
 * Represents the React TextArea Component
 * ```html
 * <TextArea value={value}></TextArea>
 * ```
 */
var TextAreaComponent = /** @class */ (function (_super) {
    textarea_component_extends(TextAreaComponent, _super);
    function TextAreaComponent(props) {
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
    TextAreaComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement(react.Fragment, null, [].concat(react.createElement("textarea", this.getDefaultAttributes()), this.portals));
        }
    };
    return TextAreaComponent;
}(ej2_inputs/* TextArea */.fs));

(0,ej2_react_base/* applyMixins */.XJ)(TextAreaComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-inputs/src/textarea/index.js


;// ./node_modules/@syncfusion/ej2-react-inputs/src/numerictextbox/numerictextbox.component.js
var numerictextbox_component_extends = (undefined && undefined.__extends) || (function () {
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
 * Represents the React NumericTextBox Component
 * ```html
 * <NumericTextBox value={value}></NumericTextBox>
 * ```
 */
var NumericTextBoxComponent = /** @class */ (function (_super) {
    numerictextbox_component_extends(NumericTextBoxComponent, _super);
    function NumericTextBoxComponent(props) {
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
    NumericTextBoxComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement(react.Fragment, null, [].concat(react.createElement("input", this.getDefaultAttributes()), this.portals));
        }
    };
    return NumericTextBoxComponent;
}(ej2_inputs/* NumericTextBox */.uI));

(0,ej2_react_base/* applyMixins */.XJ)(NumericTextBoxComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-inputs/src/numerictextbox/index.js


;// ./node_modules/@syncfusion/ej2-react-inputs/src/maskedtextbox/maskedtextbox.component.js
var maskedtextbox_component_extends = (undefined && undefined.__extends) || (function () {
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
 * Represents the React MaskedTextBox Component
 * ```html
 * <MaskedTextBox value={value}></MaskedTextBox>
 * ```
 */
var MaskedTextBoxComponent = /** @class */ (function (_super) {
    maskedtextbox_component_extends(MaskedTextBoxComponent, _super);
    function MaskedTextBoxComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.controlAttributes = ['name'];
        _this.initRenderCalled = false;
        _this.checkInjectedModules = false;
        _this.statelessTemplateProps = null;
        _this.templateProps = null;
        _this.immediateRender = false;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    MaskedTextBoxComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement(react.Fragment, null, [].concat(react.createElement("input", this.getDefaultAttributes()), this.portals));
        }
    };
    return MaskedTextBoxComponent;
}(ej2_inputs/* MaskedTextBox */.yi));

(0,ej2_react_base/* applyMixins */.XJ)(MaskedTextBoxComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-inputs/src/maskedtextbox/index.js


;// ./node_modules/@syncfusion/ej2-react-inputs/src/slider/slider.component.js
var slider_component_extends = (undefined && undefined.__extends) || (function () {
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
 * Represents the React Slider Component
 * ```html
 * <Slider value={value}></Slider>
 * ```
 */
var SliderComponent = /** @class */ (function (_super) {
    slider_component_extends(SliderComponent, _super);
    function SliderComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.controlAttributes = ['name'];
        _this.initRenderCalled = false;
        _this.checkInjectedModules = false;
        _this.statelessTemplateProps = null;
        _this.templateProps = null;
        _this.immediateRender = true;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    SliderComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement('div', this.getDefaultAttributes(), [].concat(this.props.children, this.portals));
        }
    };
    return SliderComponent;
}(ej2_inputs/* Slider */.Ap));

(0,ej2_react_base/* applyMixins */.XJ)(SliderComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-inputs/src/slider/index.js


;// ./node_modules/@syncfusion/ej2-react-inputs/src/uploader/files-directive.js
var files_directive_extends = (undefined && undefined.__extends) || (function () {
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
 * `FilesDirective` represent a file of the react uploader.
 * It must be contained in a Uploader component(`UploaderComponent`).
 * ```tsx
 * <UploaderComponent multiple={true}>
 *   <FilesDirective>
 *    <FileDirective name='Java' size=23000 type='pdf'><FileDirective>
 *    <FileDirective name='C++' size=30000 type='.docx'><FileDirective>
 *   </FilesDirective>
 * </UploaderComponent>
 * ```
 */
var UploadedFilesDirective = /** @class */ (function (_super) {
    files_directive_extends(UploadedFilesDirective, _super);
    function UploadedFilesDirective() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    UploadedFilesDirective.moduleName = 'uploadedFiles';
    return UploadedFilesDirective;
}(ej2_react_base/* ComplexBase */.qL));

var FilesDirective = /** @class */ (function (_super) {
    files_directive_extends(FilesDirective, _super);
    function FilesDirective() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    FilesDirective.propertyName = 'files';
    FilesDirective.moduleName = 'files';
    return FilesDirective;
}(ej2_react_base/* ComplexBase */.qL));


;// ./node_modules/@syncfusion/ej2-react-inputs/src/uploader/uploader.component.js
var uploader_component_extends = (undefined && undefined.__extends) || (function () {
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
 * Represents the React Uploader Component
 * ```html
 * <UploaderComponent></UploaderComponent>
 * ```
 */
var UploaderComponent = /** @class */ (function (_super) {
    uploader_component_extends(UploaderComponent, _super);
    function UploaderComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.initRenderCalled = false;
        _this.checkInjectedModules = false;
        _this.directivekeys = { 'files': 'uploadedFiles' };
        _this.statelessTemplateProps = null;
        _this.templateProps = null;
        _this.immediateRender = false;
        _this.isReactMock = true;
        _this.portals = [];
        return _this;
    }
    UploaderComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement(react.Fragment, null, [].concat(react.createElement("input", this.getDefaultAttributes()), this.portals));
        }
    };
    return UploaderComponent;
}(ej2_inputs/* Uploader */.d9));

(0,ej2_react_base/* applyMixins */.XJ)(UploaderComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-inputs/src/uploader/index.js



;// ./node_modules/@syncfusion/ej2-react-inputs/src/color-picker/colorpicker.component.js
var colorpicker_component_extends = (undefined && undefined.__extends) || (function () {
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
 * Represents the React ColorPicker Component
 * ```html
 * <ColorPickerComponent></ColorPickerComponent>
 * ```
 */
var ColorPickerComponent = /** @class */ (function (_super) {
    colorpicker_component_extends(ColorPickerComponent, _super);
    function ColorPickerComponent(props) {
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
    ColorPickerComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement(react.Fragment, null, [].concat(react.createElement("input", this.getDefaultAttributes()), this.portals));
        }
    };
    return ColorPickerComponent;
}(ej2_inputs/* ColorPicker */.sk));

(0,ej2_react_base/* applyMixins */.XJ)(ColorPickerComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-inputs/src/color-picker/index.js


;// ./node_modules/@syncfusion/ej2-react-inputs/src/signature/signature.component.js
var signature_component_extends = (undefined && undefined.__extends) || (function () {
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
 * Represents the React Signature Component
 * ```html
 * <SignatureComponent></SignatureComponent>
 * ```
 */
var SignatureComponent = /** @class */ (function (_super) {
    signature_component_extends(SignatureComponent, _super);
    function SignatureComponent(props) {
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
    SignatureComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement('canvas', this.getDefaultAttributes(), [].concat(this.props.children, this.portals));
        }
    };
    return SignatureComponent;
}(ej2_inputs/* Signature */.to));

(0,ej2_react_base/* applyMixins */.XJ)(SignatureComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-inputs/src/signature/index.js


;// ./node_modules/@syncfusion/ej2-react-inputs/src/rating/rating.component.js
var rating_component_extends = (undefined && undefined.__extends) || (function () {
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
 * Represents the React Rating Component
 * ```html
 * <RatingComponent value={value}></RatingComponent>
 * ```
 */
var RatingComponent = /** @class */ (function (_super) {
    rating_component_extends(RatingComponent, _super);
    function RatingComponent(props) {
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
    RatingComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement(react.Fragment, null, [].concat(react.createElement("input", this.getDefaultAttributes()), this.portals));
        }
    };
    return RatingComponent;
}(ej2_inputs/* Rating */.GW));

(0,ej2_react_base/* applyMixins */.XJ)(RatingComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-inputs/src/rating/index.js


;// ./node_modules/@syncfusion/ej2-react-inputs/src/otp-input/otpinput.component.js
var otpinput_component_extends = (undefined && undefined.__extends) || (function () {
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
 * Represents the React OtpInput Component
 * ```html
 * <OtpInputComponent value={value}></OtpInputComponent>
 * ```
 */
var OtpInputComponent = /** @class */ (function (_super) {
    otpinput_component_extends(OtpInputComponent, _super);
    function OtpInputComponent(props) {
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
    OtpInputComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement('div', this.getDefaultAttributes(), [].concat(this.props.children, this.portals));
        }
    };
    return OtpInputComponent;
}(ej2_inputs/* OtpInput */.IS));

(0,ej2_react_base/* applyMixins */.XJ)(OtpInputComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-inputs/src/otp-input/index.js


;// ./node_modules/@syncfusion/ej2-react-inputs/src/smart-textarea/smarttextarea.component.js
var smarttextarea_component_extends = (undefined && undefined.__extends) || (function () {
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
 * Represents the React Smart TextArea Component
 * ```html
 * <SmartTextArea></SmartTextArea>
 * ```
 */
var SmartTextAreaComponent = /** @class */ (function (_super) {
    smarttextarea_component_extends(SmartTextAreaComponent, _super);
    function SmartTextAreaComponent(props) {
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
    SmartTextAreaComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement(react.Fragment, null, [].concat(react.createElement("textarea", this.getDefaultAttributes()), this.portals));
        }
    };
    return SmartTextAreaComponent;
}(ej2_inputs/* SmartTextArea */.Wy));

(0,ej2_react_base/* applyMixins */.XJ)(SmartTextAreaComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-inputs/src/smart-textarea/index.js


;// ./node_modules/@syncfusion/ej2-react-inputs/src/speech-to-text/speechtotext.component.js
var speechtotext_component_extends = (undefined && undefined.__extends) || (function () {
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
 * Represents the React SpeechToText Component
 * ```html
 * <SpeechToTextComponent></SpeechToTextComponent>
 * ```
 */
var SpeechToTextComponent = /** @class */ (function (_super) {
    speechtotext_component_extends(SpeechToTextComponent, _super);
    function SpeechToTextComponent(props) {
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
    SpeechToTextComponent.prototype.render = function () {
        this.isReactMock = false;
        if (((this.element && !this.initRenderCalled) || this.refreshing) && !this.isReactForeceUpdate) {
            _super.prototype.render.call(this);
            this.initRenderCalled = true;
        }
        else {
            return react.createElement('button', this.getDefaultAttributes(), [].concat(this.props.children, this.portals));
        }
    };
    return SpeechToTextComponent;
}(ej2_inputs/* SpeechToText */.j7));

(0,ej2_react_base/* applyMixins */.XJ)(SpeechToTextComponent, [ej2_react_base/* ComponentBase */.xu, react.Component]);

;// ./node_modules/@syncfusion/ej2-react-inputs/src/speech-to-text/index.js


;// ./node_modules/@syncfusion/ej2-react-inputs/src/index.js














;// ./node_modules/@syncfusion/ej2-react-inputs/index.js
/**
 * index
 */



/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, [5288,8120,6676,8763,4176,3958,9770,7717,2704,6188,4666,5508,3940,7619,8566,9744,629,5343,3978,1388,3070,41,2675,6143,4865,8441,1684,7358], () => (__webpack_exec__(9274)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ _N_E = __webpack_exports__;
/******/ }
]);