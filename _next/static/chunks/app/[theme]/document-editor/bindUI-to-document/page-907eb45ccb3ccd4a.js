(self["webpackChunk_N_E"] = self["webpackChunk_N_E"] || []).push([[9698],{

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

/***/ 2668:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(5155);
/* harmony import */ var _syncfusion_ej2_react_documenteditor__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(5779);
/* harmony import */ var _title_bar__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(1557);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(2115);
/* harmony import */ var _syncfusion_ej2_react_inputs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(9449);
/* harmony import */ var _syncfusion_ej2_react_buttons__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(8667);
/* harmony import */ var _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(6717);
/* harmony import */ var _data__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(4865);
/* harmony import */ var _default_component_css__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(9747);
/* harmony import */ var _default_component_css__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(_default_component_css__WEBPACK_IMPORTED_MODULE_8__);
/* __next_internal_client_entry_do_not_use__ default auto */ 








_syncfusion_ej2_react_documenteditor__WEBPACK_IMPORTED_MODULE_1__/* .DocumentEditorContainerComponent */ .BdB.Inject(_syncfusion_ej2_react_documenteditor__WEBPACK_IMPORTED_MODULE_1__/* .Toolbar */ .M7E);
// tslint:disable:max-line-length
const BindUIToDocument = ()=>{
    (0,react__WEBPACK_IMPORTED_MODULE_3__.useEffect)(()=>{
        rendereComplete();
    }, []);
    let hostUrl = 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/';
    let container = (0,react__WEBPACK_IMPORTED_MODULE_3__.useRef)(null);
    let titleBar;
    let placeHolderPrefix = 'placeHolder_';
    const settings = {
        showRuler: true
    };
    const nameBox = (0,react__WEBPACK_IMPORTED_MODULE_3__.useRef)(null);
    const dateBox = (0,react__WEBPACK_IMPORTED_MODULE_3__.useRef)(null);
    const addressBox = (0,react__WEBPACK_IMPORTED_MODULE_3__.useRef)(null);
    const phoneBox = (0,react__WEBPACK_IMPORTED_MODULE_3__.useRef)(null);
    const emailBox = (0,react__WEBPACK_IMPORTED_MODULE_3__.useRef)(null);
    let toolbarOptions = [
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
        'UpdateFields'
    ];
    const onLoadDefault = ()=>{
        container.current.documentEditor.open(JSON.stringify(_data__WEBPACK_IMPORTED_MODULE_7__/* .bindUi */ ._M));
        container.current.documentEditor.documentName = 'Bind Content Control Data';
        titleBar.updateDocumentTitle();
        container.current.documentChange = ()=>{
            titleBar.updateDocumentTitle();
            container.current.documentEditor.focusIn();
        };
        bindToForm();
    };
    const rendereComplete = ()=>{
        window.onbeforeunload = function() {
            return 'Want to save your changes?';
        };
        container.current.showPropertiesPane = false;
        // this.container.documentEditor.pageOutline = '#E0E0E0';
        // this.container.documentEditor.acceptTab = true;
        container.current.documentEditor.resize();
        titleBar = new _title_bar__WEBPACK_IMPORTED_MODULE_2__/* .TitleBar */ .c(document.getElementById('documenteditor_titlebar'), container.current.documentEditor, true);
        onLoadDefault();
    };
    const bindToDocument = ()=>{
        let bookmarkobj = {};
        const data = [];
        bookmarkobj['Name'] = nameBox.current.value;
        bookmarkobj['DOB'] = dateBox.current.value;
        bookmarkobj['Address'] = addressBox.current.value;
        bookmarkobj['Phone'] = phoneBox.current.value;
        bookmarkobj['Email'] = emailBox.current.value;
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__/* .isNullOrUndefined */ .hX)(bookmarkobj['Name'])) {
            const contentControlData = {
                title: placeHolderPrefix + 'Name',
                tag: '',
                value: bookmarkobj['Name'],
                canDelete: false,
                canEdit: false,
                type: 'RichText'
            };
            data.push(contentControlData);
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__/* .isNullOrUndefined */ .hX)(bookmarkobj['DOB'])) {
            const contentControlData = {
                title: placeHolderPrefix + 'DOB',
                tag: '',
                value: bookmarkobj['DOB'],
                canDelete: false,
                canEdit: false,
                type: 'Date'
            };
            data.push(contentControlData);
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__/* .isNullOrUndefined */ .hX)(bookmarkobj['Address'])) {
            const contentControlData = {
                title: placeHolderPrefix + 'Address',
                tag: '',
                value: bookmarkobj['Address'],
                canDelete: false,
                canEdit: false,
                type: 'RichText'
            };
            data.push(contentControlData);
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__/* .isNullOrUndefined */ .hX)(bookmarkobj['Phone'])) {
            const contentControlData = {
                title: placeHolderPrefix + 'Phone',
                tag: '',
                value: bookmarkobj['Phone'],
                canDelete: false,
                canEdit: false,
                type: 'RichText'
            };
            data.push(contentControlData);
        }
        if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__/* .isNullOrUndefined */ .hX)(bookmarkobj['Email'])) {
            const contentControlData = {
                title: placeHolderPrefix + 'Email',
                tag: '',
                value: bookmarkobj['Email'],
                canDelete: false,
                canEdit: false,
                type: 'RichText'
            };
            data.push(contentControlData);
        }
        container.current.documentEditor.importContentControlData(data);
    };
    const bindToForm = ()=>{
        let contentControlInfos = container.current.documentEditor.exportContentControlData();
        if (contentControlInfos.length > 0) {
            for(let i = 0; i < contentControlInfos.length; i++){
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__/* .isNullOrUndefined */ .hX)(contentControlInfos[i].title) && contentControlInfos[i].title.indexOf('Name') > -1) {
                    nameBox.current.value = contentControlInfos[i].value;
                }
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__/* .isNullOrUndefined */ .hX)(contentControlInfos[i].title) && contentControlInfos[i].title.indexOf('DOB') > -1) {
                    dateBox.current.value = contentControlInfos[i].value;
                }
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__/* .isNullOrUndefined */ .hX)(contentControlInfos[i].title) && contentControlInfos[i].title.indexOf('Address') > -1) {
                    addressBox.current.value = contentControlInfos[i].value;
                }
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__/* .isNullOrUndefined */ .hX)(contentControlInfos[i].title) && contentControlInfos[i].title.indexOf('Phone') > -1) {
                    phoneBox.current.value = contentControlInfos[i].value;
                }
                if (!(0,_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_6__/* .isNullOrUndefined */ .hX)(contentControlInfos[i].title) && contentControlInfos[i].title.indexOf('Email') > -1) {
                    emailBox.current.value = contentControlInfos[i].value;
                }
            }
        }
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
                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_documenteditor__WEBPACK_IMPORTED_MODULE_1__/* .DocumentEditorContainerComponent */ .BdB, {
                            id: "container",
                            ref: container,
                            style: {
                                display: 'block'
                            },
                            height: '590px',
                            serviceUrl: hostUrl,
                            enableToolbar: true,
                            locale: "en",
                            toolbarItems: toolbarOptions
                        })
                    })
                ]
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                className: "col-lg-3 property-section",
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                        className: "content-wrapper sb-content-tab-header",
                        children: [
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                className: "property-panel-header",
                                children: "Form UI"
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_inputs__WEBPACK_IMPORTED_MODULE_4__/* .TextBoxComponent */ .OV, {
                                    id: "firstName",
                                    ref: nameBox,
                                    placeholder: "Name",
                                    floatLabelType: "Auto"
                                })
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                style: {
                                    marginTop: '20px',
                                    marginBottom: '0px'
                                },
                                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_inputs__WEBPACK_IMPORTED_MODULE_4__/* .TextBoxComponent */ .OV, {
                                    id: "birthDate",
                                    ref: dateBox,
                                    placeholder: "Date[DD/MM/YYYY]",
                                    floatLabelType: "Auto"
                                })
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                style: {
                                    marginTop: '20px',
                                    marginBottom: '0px'
                                },
                                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_inputs__WEBPACK_IMPORTED_MODULE_4__/* .TextBoxComponent */ .OV, {
                                    id: "address",
                                    ref: addressBox,
                                    placeholder: "Address",
                                    floatLabelType: "Auto"
                                })
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                style: {
                                    marginTop: '20px',
                                    marginBottom: '0px'
                                },
                                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_inputs__WEBPACK_IMPORTED_MODULE_4__/* .TextBoxComponent */ .OV, {
                                    id: "phone",
                                    ref: phoneBox,
                                    placeholder: "Phone",
                                    floatLabelType: "Auto"
                                })
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                style: {
                                    marginTop: '20px',
                                    marginBottom: '20px'
                                },
                                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_inputs__WEBPACK_IMPORTED_MODULE_4__/* .TextBoxComponent */ .OV, {
                                    id: "email",
                                    ref: emailBox,
                                    placeholder: "Email",
                                    floatLabelType: "Auto"
                                })
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                        className: "content-wrapper",
                        children: [
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                style: {
                                    marginTop: '20px',
                                    marginRight: '10px',
                                    marginBottom: '10px',
                                    marginLeft: '0px'
                                },
                                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_buttons__WEBPACK_IMPORTED_MODULE_5__/* .ButtonComponent */ .Qp, {
                                    id: "BindToDocument",
                                    cssClass: "e-bind-btn",
                                    onClick: bindToDocument.bind(undefined),
                                    children: "Bind Form UI Data To Document"
                                })
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                                style: {
                                    marginTop: '10px',
                                    marginBottom: '0px'
                                },
                                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_buttons__WEBPACK_IMPORTED_MODULE_5__/* .ButtonComponent */ .Qp, {
                                    id: "BindToForm",
                                    cssClass: "e-bind-btn",
                                    onClick: bindToForm.bind(undefined),
                                    children: "Bind Document Data To Form UI"
                                })
                            })
                        ]
                    })
                ]
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                id: "defaultDialog"
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                id: "action-description",
                children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                    children: "This example showcases how to retrieve content control data from a document and subsequently import data into it."
                })
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                id: "description",
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                        children: "Content controls are individual controls that users can add and customize for use in templates, forms, and documents."
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("ul", {
                        children: [
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                                children: "Rich Text: Format and manage rich text with ease, allowing for bold, italic, and underlined text, among other formatting options. This control provides a rich editing experience, making your documents more dynamic and visually appealing."
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                                children: "Plain Text: Insert and edit plain text effortlessly, ensuring a clean and straightforward document layout. Ideal for simple text entries without the need for complex formatting."
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                                children: "Dropdown List: Create and customize dropdown menus to streamline user input and enhance form functionality. This control simplifies data entry by providing predefined options for users to choose from."
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                                children: "Combobox: Combine text input and dropdown options to offer flexible user interaction. Users can either select from a list of predefined choices or enter their own text, increasing versatility."
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                                children: "Date Picker: Select and insert dates with an intuitive picker, reducing the chances of formatting errors. This control makes date entry quick and consistent across your documents."
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                                children: "Check Box: Add check boxes for easy task tracking and selection, perfect for creating lists and forms. Users can quickly mark items as completed, improving document interactivity."
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
                                children: "Image: Insert and manage images seamlessly, enhancing the visual appeal of your documents. This control supports various image formats and allows for easy resizing and positioning."
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("p", {
                        style: {
                            'display': 'block'
                        },
                        children: [
                            " More information about the document editor features can be found in this ",
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("a", {
                                target: "_blank",
                                href: "https://help.syncfusion.com/document-processing/word/word-processor/react/content-control",
                                children: "documentation section."
                            })
                        ]
                    })
                ]
            })
        ]
    });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (BindUIToDocument);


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



/***/ }),

/***/ 9560:
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {

Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 2668));


/***/ }),

/***/ 9747:
/***/ (() => {

// extracted by mini-css-extract-plugin

/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, [9858,8120,6676,8763,4176,3958,9770,7717,2704,6188,4666,5508,3940,7619,8566,9744,629,5343,3978,1388,3070,41,2675,6143,4865,8441,1684,7358], () => (__webpack_exec__(9560)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ _N_E = __webpack_exports__;
/******/ }
]);