(self["webpackChunk_N_E"] = self["webpackChunk_N_E"] || []).push([[259],{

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

/***/ 2579:
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {

Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 5841));


/***/ }),

/***/ 5841:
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
/* harmony import */ var _syncfusion_ej2_react_buttons__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(8667);
/* harmony import */ var _syncfusion_ej2_popups__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(7995);
/* harmony import */ var _syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(6717);
/* harmony import */ var _data__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(4865);
/* __next_internal_client_entry_do_not_use__ default auto */ 








//Document Editor Arabic Sample Locale
_syncfusion_ej2_base__WEBPACK_IMPORTED_MODULE_7__/* .L10n */ .Wo.load({
    "ar-AE": {
        documenteditor: {
            Table: "الجدول",
            Row: "الصف",
            Cell: "الخليه",
            Ok: "موافق",
            Cancel: "إلغاء الأمر",
            Size: "حجم",
            "Preferred Width": "العرض المفضل",
            Points: "نقاط",
            Percent: "المائه",
            "Measure in": "القياس في",
            Alignment: "محاذاه",
            Left: "اليسار",
            Center: "مركز",
            Right: "الحق",
            Justify: "تبرير",
            "Indent from left": "مسافة بادئه من اليسار",
            "Borders and Shading": "الحدود والتظليل",
            Options: "خيارات",
            "Specify height": "تحديد الارتفاع",
            "At least": "الاقل",
            Exactly: "تماما",
            "Row height is": "ارتفاع الصف هو",
            "Allow row to break across pages": "السماح للصف بالخروج عبر الصفحات",
            "Repeat as header row at the top of each page": "تكرار كصف راس في اعلي كل صفحه",
            "Vertical alignment": "محاذاة عموديه",
            Top: "أعلى",
            Bottom: "اسفل",
            "Default cell margins": "هوامش الخلية الافتراضية",
            "Default cell spacing": "تباعد الخلايا الافتراضي",
            "Allow spacing between cells": "السماح بالتباعد بين الخلايا",
            "Cell margins": "هوامش الخلية",
            "Same as the whole table": "نفس الجدول بأكمله",
            Borders: "الحدود",
            None: "اي",
            Style: "نمط",
            Width: "عرض",
            Height: "ارتفاع",
            Letter: "رساله",
            Tabloid: "التابلويد",
            Legal: "القانونيه",
            Statement: "بيان",
            Executive: "التنفيذي",
            A3: "A3",
            A4: "A4",
            A5: "A5",
            B4: "B4",
            B5: "B5",
            "Custom Size": "حجم مخصص",
            "Different odd and even": "مختلفه غريبه وحتى",
            "Different first page": "صفحه اولي مختلفه",
            "From edge": "من الحافة",
            Header: "راس",
            Footer: "تذييل الصفحه",
            Margin: "الهوامش",
            Paper: "الورق",
            Layout: "تخطيط",
            Orientation: "التوجه",
            Landscape: "المناظر الطبيعيه",
            Portrait: "صوره",
            "Show page numbers": "إظهار أرقام الصفحات",
            "Right align page numbers": "محاذاة أرقام الصفحات إلى اليمين",
            Nothing: "شيء",
            "Tab leader": "قائد علامة التبويب",
            "Show levels": "إظهار المستويات",
            "Use hyperlinks instead of page numbers": "استخدام الارتباطات التشعبية بدلا من أرقام الصفحات",
            "Build table of contents from": "إنشاء جدول محتويات من",
            Styles: "انماط",
            "Available styles": "الأنماط المتاحة",
            "TOC level": "مستوي جدول المحتويات",
            Heading: "عنوان",
            "Heading 1": "العنوان 1",
            "Heading 2": "العنوان 2",
            "Heading 3": "العنوان 3",
            "Heading 4": "العنوان 4",
            "Heading 5": "العنوان 5",
            "Heading 6": "العنوان 6",
            "List Paragraph": "قائمه الفقرة",
            Normal: "العاديه",
            "Outline levels": "مستويات المخطط التفصيلي",
            "Table entry fields": "حقول إدخال الجدول",
            Modify: "تعديل",
            Color: "لون",
            Setting: "اعداد",
            Box: "مربع",
            All: "جميع",
            Custom: "المخصصه",
            Preview: "معاينه",
            Shading: "التظليل",
            Fill: "ملء",
            "Apply To": "تنطبق علي",
            "Table Properties": "خصائص الجدول",
            "Cell Options": "خيارات الخلية",
            "Table Options": "خيارات الجدول",
            "Insert Table": "ادراج جدول",
            "Number of columns": "عدد الاعمده",
            "Number of rows": "عدد الصفوف",
            "Text to display": "النص الذي سيتم عرضه",
            Address: "عنوان",
            "Insert Hyperlink": "ادراج ارتباط تشعبي",
            "Edit Hyperlink": "تحرير ارتباط تشعبي",
            Insert: "ادراج",
            General: "العامه",
            Indentation: "المسافه البادئه",
            "Before text": "قبل النص",
            Special: "الخاصه",
            "First line": "السطر الأول",
            Hanging: "معلقه",
            "After text": "بعد النص",
            By: "من قبل",
            Before: "قبل",
            "Line Spacing": "تباعد الأسطر",
            After: "بعد",
            At: "في",
            Multiple: "متعدده",
            Spacing: "تباعد",
            "Define new Multilevel list": "تعريف قائمه متعددة الاصعده جديده",
            "List level": "مستوي القائمة",
            "Choose level to modify": "اختيار مستوي لتعديل",
            Level: "مستوي",
            "Number format": "تنسيق الأرقام",
            "Number style for this level": "نمط الرقم لهذا المستوي",
            "Enter formatting for number": "إدخال تنسيق لرقم",
            "Start at": "أبدا في",
            "Restart list after": "أعاده تشغيل القائمة بعد",
            Position: "موقف",
            "Text indent at": "المسافة البادئة للنص في",
            "Aligned at": "محاذاة في",
            "Follow number with": "اتبع الرقم مع",
            "Tab character": "حرف علامة التبويب",
            Space: "الفضاء",
            Arabic: "العربية",
            UpRoman: "UpRoman",
            LowRoman: "لورومان",
            UpLetter: "الوصلة الصاعدة",
            LowLetter: "الحرف المنخفض",
            Number: "عدد",
            "Leading zero": "الصفر الرئيسي",
            Bullet: "رصاصه",
            Ordinal: "الترتيبيه",
            "Ordinal Text": "النص الترتيبي",
            "For East": "للشرق",
            "No Restart": "لا أعاده تشغيل",
            Font: "الخط",
            "Font style": "نمط الخط",
            "Underline style": "نمط التسطير",
            "Font color": "لون الخط",
            Effects: "الاثار",
            Strikethrough: "يتوسطه",
            Superscript: "مرتفع",
            Subscript: "منخفض",
            "Double strikethrough": "يتوسطه خط مزدوج",
            Regular: "العاديه",
            Bold: "جريئه",
            Italic: "مائل",
            Cut: "قطع",
            Copy: "نسخ",
            Paste: "لصق",
            Hyperlink: "الارتباط التشعبي",
            "Open Hyperlink": "فتح ارتباط تشعبي",
            "Copy Hyperlink": "نسخ ارتباط تشعبي",
            "Remove Hyperlink": "أزاله ارتباط تشعبي",
            Paragraph: "الفقره",
            "Linked Style": "مرتبط (فقره وحرف)",
            Character: "حرف",
            "Merge Cells": "دمج الخلايا",
            "Insert Above": "ادراج أعلاه",
            "Insert Below": "تدرج أدناه",
            "Insert Left": "ادراج إلى اليسار",
            "Insert Right": "ادراج اليمين",
            Delete: "حذف",
            "Delete Table": "حذف جدول",
            "Delete Row": "حذف الصف",
            "Delete Column": "حذف العمود",
            "File Name": "اسم الملف",
            "Format Type": "نوع التنسيق",
            Save: "حفظ",
            Navigation: "التنقل",
            Results: "نتائج",
            Replace: "استبدال",
            "Replace All": "استبدال الكل",
            "We replaced all": "لقد استبدلنا جميع",
            Find: "العثور",
            "No matches": "لا توجد تطابقات",
            "All Done": "جميع الإنجازات",
            Result: "نتيجه",
            of: "من",
            instances: "الحالات",
            with: "مع",
            "Click to follow link": "انقر لمتابعه الرابط",
            "Continue Numbering": "متابعه الترقيم",
            "Bookmark name": "اسم الاشاره المرجعية",
            Close: "اغلاق",
            "Restart At": "أعاده التشغيل في",
            Properties: "خصائص",
            Name: "اسم",
            "Style type": "نوع النمط",
            "Style based on": "نمط يستند إلى",
            "Style for following paragraph": "نمط للفقرة التالية",
            Formatting: "التنسيق",
            "Numbering and Bullets": "الترقيم والتعداد النقطي",
            Numbering: "ترقيم",
            "Update Field": "حقل التحديث",
            "Edit Field": "تحرير الحقل",
            Bookmark: "الاشاره المرجعيه",
            "Page Setup": "اعداد الصفحة",
            "No bookmarks found": "لم يتم العثور علي إشارات مرجعيه",
            "Number format tooltip information": "تنسيق الرقم علي مستوي واحد: </فرع> [البادئة]% [LEVELNUMBER] [اللاحقة] </فرع> علي سبيل المثال ، سيعرض ' الفصل %1 ' ترقيما مثل </فرع> الفصل 1. البند </فرع> الفصل 2. البند </فرع>... </فرع> الفصل نون-البند </فرع> </فرع> تنسيق عدد متعدد الاصعده: </br> [بادئه]% [LEVELNUMBER] [لاحقه] + [بادئه]% [LEVELNUMBER] [لاحقه] </br> علي سبيل المثال ، '%1.2. ' سيتم عرض ترقيم مثل </فرع> 1.1. البند </فرع> 1.2. البند </فرع>... </فرع>1. N. البند",
            Format: "تنسيق",
            "Create New Style": "إنشاء نمط جديد",
            "Modify Style": "تعديل النمط",
            New: "الجديد",
            Bullets: "الرصاص",
            "Use bookmarks": "استخدام الإشارات المرجعية",
            "Table of Contents": "جدول المحتويات",
            AutoFit: "الاحتواء",
            "AutoFit to Contents": "احتواء تلقائي للمحتويات",
            "AutoFit to Window": "احتواء تلقائي إلى اطار",
            "Fixed Column Width": "عرض عمود ثابت",
            Reset: "اعاده تعيين",
            "Match case": "حاله المباراة",
            "Whole words": "كلمات كامله",
            Add: "اضافه",
            "Go To": "الانتقال إلى",
            "Search for": "ابحث عن",
            "Replace with": "استبدال ب",
            "TOC 1": "جدول المحتويات 1",
            "TOC 2": "جدول المحتويات 2",
            "TOC 3": "جدول المحتويات 3",
            "TOC 4": "جدول المحتويات 4",
            "TOC 5": "جدول المحتويات 5",
            "TOC 6": "جدول المحتويات 6",
            "TOC 7": "جدول المحتويات 7",
            "TOC 8": "جدول المحتويات 8",
            "TOC 9": "جدول المحتويات 9",
            "Right-to-left": "من اليمين إلى اليسار",
            "Left-to-right": "من اليسار إلى اليمين",
            Direction: "الاتجاه",
            "Table direction": "اتجاه الجدول",
            "Indent from right": "مسافة بادئه من اليمين",
            "Contextual Spacing": "عدم أضافه مسافة بين فقرات نفس الأنماط",
            "Password Mismatch": "كلمه المرور لا  تتطابق",
            "Restrict Editing": "تقييد التحرير",
            "Formatting restrictions": "قيود التنسيق",
            "Allow formatting": "السماح بالتنسيق",
            "Editing restrictions": "قيود التحرير",
            "Read only": "للقراءة فقط",
            "Exceptions Optional": "الاستثناءات (اختياري)",
            "Select Part Of Document And User": "حدد أجزاء من المستند واختر المستخدمين المسموح لهم  بتحريرها بحريه.",
            Everyone: "الجميع",
            "More users": "المزيد من المستخدمين",
            "Add Users": "أضافه مستخدمين",
            "Enforcing Protection": "نعم ، أبدا بفرض الحماية",
            "Start Enforcing Protection": "بدء فرض الحماية",
            "Enter User": "ادخل المستخدم",
            Users: "المستخدمين",
            "Enter new password": "ادخل كلمه مرور جديده",
            "Reenter new password to confirm": "أعد إدخال كلمه مرور جديده للتاكيد",
            "Your permissions": "الأذونات الخاصة بك",
            "Protected Document": "هذا المستند محمي من التحرير غير المقصود .  يمكنك التحرير في هذه المنطقة.",
            "You may format text only with certain styles": "يمكنك تنسيق النص فقط مع أنماط معينه.",
            "Stop Protection": "إيقاف الحماية",
            Password: "كلمه المرور",
            "Spelling Editor": "محرر الإملاء",
            Spelling: "الاملائي",
            "Spell Check": "التدقيق الإملائي",
            "Underline errors": "أخطاء التسطير",
            Ignore: "تجاهل",
            "Ignore all": "تجاهل الكل",
            "Add to Dictionary": "أضافه إلى القاموس",
            Change: "تغيير",
            "Change All": "تغيير الكل",
            Suggestions: "اقتراحات",
            "The password is incorrect": "كلمه المرور غير صحيحه",
            "Error in establishing connection with web server": "خطا في تاسيس اتصال مع ملقم ويب",
            "Highlight the regions I can edit": "تسليط الضوء علي المناطق يمكنني تحرير",
            "Show All Regions I Can Edit": "إظهار كل المناطق التي يمكنني تحريرها",
            "Find Next Region I Can Edit": "اعثر علي المنطقة التالية التي يمكنني تحريرها",
            "Keep source formatting": "الاحتفاظ بتنسيق المصدر",
            "Match destination formatting": "مطابقه تنسيق الوجهة",
            "Text only": "النص فقط",
            Comments: "تعليقات",
            "Type your comment": "اكتب تعليقك",
            Post: "وظيفه",
            Reply: "الرد",
            "New Comment": "تعليق جديد",
            Edit: "تحرير",
            Resolve: "حل",
            Reopen: "فتح",
            "No comments in this document": "لا توجد تعليقات في هذا المستند",
            more: "اكثر",
            "Type your comment here": "اكتب تعليقك الاستماع",
            "Next Comment": "التعليق التالي",
            "Previous Comment": "التعليق السابق",
            "Un-posted comments": "Un-نشر التعليقات",
            "Discard Comment": "لم يتم نشر التعليقات المضافة. إذا قمت بالمتابعة ، سيتم تجاهل هذا التعليق.",
            "Drop Down Form Field": "حقل نموذج منسدل",
            "Drop-down items": "عناصر منسدلة",
            "Items in drop-down list": "العناصر في القائمة المنسدلة",
            ADD: "أضف",
            REMOVE: "إزالة",
            "Field settings": "الإعدادات الميدانية",
            Tooltip: "تلميح",
            "Drop-down enabled": "تم تمكين القائمة المنسدلة",
            "Check Box Form Field": "حقل نموذج خانة الاختيار",
            "Check box size": "حجم خانة الاختيار",
            Auto: "تلقاءي",
            "Default value": "القيمة الافتراضية",
            "Not checked": "غير مدقق",
            Checked: "التحقق",
            "Check box enabled": "تم تمكين خانة الاختيار",
            "Text Form Field": "حقل نموذج نصي",
            Type: "نوع",
            "Default text": "النص الافتراضي",
            "Maximum length": "الحد الأقصى لطول",
            "Text format": "تنسيق النص",
            "Fill-in enabled": "تم تمكين التعبئة",
            "Default number": "الرقم الافتراضي",
            "Default date": "التاريخ الافتراضي",
            "Date format": "صيغة التاريخ",
            "Merge Track": "لن يتم وضع علامة على هذا الإجراء كتغيير. هل تريد الاستمرار?",
            UnTrack: "لا يمكن تعقبها",
            Accept: "قبول",
            Reject: "رفض",
            "Previous Changes": "التغييرات السابقة",
            "Next Changes": "التغييرات القادمة",
            Inserted: "تم إدراجها",
            Deleted: "تم الحذف",
            Changes: "التغييرات",
            "Accept all": "قبول الكل",
            "Reject all": "رفض الكل",
            "No changes": "لا تغييرات",
            "Accept Changes": "قبول التغييرات",
            "Reject Changes": "رفض التغييرات",
            User: "المستعمل",
            View: "رأي"
        },
        'documenteditorcontainer': {
            "New": "الجديد",
            "Insert Footnote": "إدراج حاشية",
            "Insert Endnote": "إدراج التعليق الختامي",
            "Footnote Tooltip": "إدراج حاشية سفلية (Alt + Ctrl + F).",
            "Endnote Tooltip": "إدراج التعليق الختامي (Alt + Ctrl + D).",
            "Open": "مفتوح",
            "Undo": "تراجع",
            "Redo": "اعاده",
            "Image": "صورة",
            "Table": "جدول",
            "Link": "رابط",
            "Bookmark": "الاشاره المرجعيه",
            "Table of Contents": "جدول المحتويات",
            "HEADING - - - - 1": "العنوان - - - - 1",
            "HEADING - - - - 2": "العنوان - - - - 2",
            "HEADING - - - - 3": "العنوان - - - - 3",
            "Header": "راس",
            "Footer": "تذييل الصفحه",
            "XML Mapping Pane": "جزء تعيين XML",
            "Page Setup": "إعداد الصفحة",
            "Page Number": "رقم الصفحة",
            "Break": "كسر",
            "Find": "وجد",
            "Local Clipboard": "الحافظة المحلية",
            "Restrict Editing": "تقييد التحرير",
            "Upload from computer": "التحميل من الكمبيوتر",
            "By URL": "حسب عنوان URL",
            "Page": "صفحة",
            "Show properties pane": "إظهار جزء الخصائص",
            "Hide properties pane": "جزء إخفاء الخصائص",
            "Next Page": "الصفحة التالية",
            "Continuous": "مستمر",
            "Header And Footer": "الرأس والتذييل",
            "Options": "خيارات",
            "XML Mapping": "تعيين XML",
            "Custom XML Part:": "جزء XML المخصص:",
            "Core Properties": "الخصائص الأساسية",
            "Levels": "المستويات",
            "Different First Page": "صفحة أولى مختلفة",
            "Different header and footer for odd and even pages": "رأس وتذييل مختلفان للصفحات الفردية والزوجية.",
            "Different Odd And Even Pages": "صفحات فردية وزوجية مختلفة",
            "Different header and footer for first page": "رأس وتذييل مختلفان للصفحة الأولى.",
            "Position": "موضع",
            "Header from Top": "رأس من الأعلى",
            "Footer from Bottom": "تذييل من الأسفل",
            "Distance from top of the page to top of the header": "المسافة من أعلى الصفحة إلى أعلى الرأس.",
            "Distance from bottom of the page to bottom of the footer": "المسافة من أسفل الصفحة إلى أسفل التذييل.",
            "Aspect ratio": "نسبة العرض إلى الارتفاع",
            "W": "W",
            "H": "H",
            "Width": "عرض",
            "Height": "ارتفاع",
            "Text": "نص",
            "Paragraph": "فقرة",
            "Fill": "ملء",
            "Fill color": "لون التعبئة",
            "Border Style": "نمط الحدود",
            "Outside borders": "خارج الحدود",
            "All borders": "جميع الحدود",
            "Inside borders": "داخل الحدود",
            "Left border": "الحدود اليسرى",
            "Inside vertical border": "داخل الحدود الرأسية",
            "Right border": "الحدود اليمنى",
            "Top border": "الحد العلوي",
            "Inside horizontal border": "داخل الحدود الأفقية",
            "Bottom border": "الحد السفلي",
            "Border color": "لون الحدود",
            "Border width": "عرض الحدود",
            "Cell": "خلية",
            "Merge cells": "دمج الخلايا",
            "Insert Or Delete": "إدراج / حذف",
            "Insert columns to the left": "إدراج أعمدة إلى اليسار",
            "Insert columns to the right": "إدراج أعمدة إلى اليمين",
            "Insert rows above": "إدراج الصفوف أعلاه",
            "Insert rows below": "إدراج الصفوف أدناه",
            "Delete rows": "حذف الصفوف",
            "Delete columns": "حذف الأعمدة",
            "Cell Margin": "هامش الخلية",
            "Top": "أعلى",
            "Bottom": "قاع",
            "Left": "يسار",
            "Right": "يمين",
            "Align Text": "محاذاة النص",
            "Align top": "محاذاة الجزء العلوي",
            "Align bottom": "محاذاة القاع",
            "Align center": "محاذاة المركز",
            "Number of heading or outline levels to be shown in table of contents": "عدد مستويات العنوان أو المخطط التفصيلي التي سيتم عرضها في جدول المحتويات.",
            "Show page numbers": "إظهار أرقام الصفحات",
            "Show page numbers in table of contents": "إظهار أرقام الصفحات في جدول المحتويات.",
            "Right align page numbers": "محاذاة أرقام الصفحات لليمين",
            "Right align page numbers in table of contents": "قم بمحاذاة أرقام الصفحات لليمين في جدول المحتويات.",
            "Use hyperlinks": "استخدام الارتباطات التشعبية",
            "Use hyperlinks instead of page numbers": "استخدم الارتباطات التشعبية بدلا من أرقام الصفحات.",
            "Font": "الخط",
            "Font Size": "حجم الخط",
            "Font color": "لون الخط",
            "Text highlight color": "لون تمييز النص",
            "Clear all formatting": "مسح جميع التنسيقات",
            "Bold Tooltip": "غامق (Ctrl+B)",
            "Italic Tooltip": "مائل (Ctrl + I)",
            "Underline Tooltip": "تسطير (Ctrl+U)",
            "Strikethrough": "يتوسطه خط",
            "Superscript Tooltip": "مرتفع (Ctrl+Shift++)",
            "Subscript Tooltip": "نصي منخفض (Ctrl+=)",
            "Align left Tooltip": "محاذاة لليسار (Ctrl+L)",
            "Center Tooltip": "الوسط (Ctrl+E)",
            "Align right Tooltip": "محاذاة لليمين (Ctrl+R)",
            "Justify Tooltip": "الضبط (Ctrl+J)",
            "Decrease indent": "تقليل المسافة البادئة",
            "Increase indent": "زيادة المسافة البادئة",
            "Line spacing": "تباعد الأسطر",
            "Bullets": "رصاص",
            "Numbering": "ترقيم",
            "Styles": "انماط",
            "Manage Styles": "إدارة الأنماط",
            "of": "من",
            "Fit one page": "تناسب صفحة واحدة",
            "Spell Check": "التدقيق الإملائي",
            "Spelling": "هجاء",
            "Underline errors": "تسطير الأخطاء",
            "Fit page width": "ملاءمة عرض الصفحة",
            "Update": "تحديث",
            "Cancel": "إلغاء الأمر",
            "Insert": "أدخل",
            "No Border": "لا حدود",
            "Create a new document": "إنشاء مستند جديد.",
            "Open a document": "افتح مستندا.",
            "Undo Tooltip": "التراجع عن العملية الأخيرة (Ctrl+Z).",
            "Redo Tooltip": "أعد العملية الأخيرة (Ctrl+Y).",
            "Insert inline picture from a file": "إدراج صورة مضمنة من ملف.",
            "Insert a table into the document": "إدراج جدول في المستند",
            "Create Hyperlink": "قم بإنشاء ارتباط في المستند للوصول السريع إلى صفحات الويب والملفات (Ctrl+K).",
            "Insert a bookmark in a specific place in this document": "إدراج إشارة مرجعية في مكان معين في هذا المستند.",
            "Provide an overview of your document by adding a table of contents": "قم بتوفير نظرة عامة على المستند عن طريق إضافة جدول محتويات.",
            "Add or edit the header": "أضف العنوان أو عدله.",
            "Add or edit the footer": "إضافة التذييل أو تحريره.",
            "Open the page setup dialog": "افتح مربع حوار إعداد الصفحة.",
            "Content Control": "التحكم في المحتوى",
            "Insert Content Control": "إدراج عنصر تحكم المحتوى",
            "Add page numbers": "إضافة أرقام الصفحات.",
            "Find Text": "البحث عن نص في المستند (Ctrl+F).",
            "Replace Text": "استبدال النص في المستند (Ctrl+H).",
            "Toggle between the internal clipboard and system clipboard": "قم بالتبديل بين الحافظة الداخلية وحافظة النظام.</br>",
            "Current Page Number": "رقم الصفحة الحالي في المستند. انقر أو اضغط للتنقل في صفحة معينة.",
            "Read only": "للقراءة فقط",
            "Protections": "الحمايه",
            "Error in establishing connection with web server": "خطأ في إنشاء اتصال بخادم الويب",
            "Single": "واحد",
            "Double": "مزدوج",
            "New comment": "تعليق جديد",
            "Comments": "التعليقات",
            "Print layout": "تخطيط الطباعة",
            "Web layout": "تخطيط الويب",
            "Form Fields": "حقول النموذج",
            "Text Form": "نموذج النص",
            "Check Box": "خانة الاختيار",
            "DropDown": "القائمة المنسدلة",
            "Update Fields": "تحديث الحقول",
            "Update cross reference fields": "تحديث حقول الإسناد الترافقي",
            "Track Changes": "تتبع التغييرات التي تم إجراؤها في المستند",
            "TrackChanges": "تتبع التغييرات",
            "AllCaps": "كل الكابس",
            "Change case Tooltip": "تغيير الحالة",
            "UPPERCASE": "الاحرف الكبيره",
            "SentenceCase": "حالة الجملة",
            "Lowercase": "صغيره",
            "CapitalizeEachWord": "كتابة كل كلمة بأحرف كبيرة",
            "ToggleCase": "tOGGLE cASE",
            "No color": "لا لون",
            "Top margin": "الهامش العلوي",
            "Bottom margin": "الهامش السفلي",
            "Left margin": "الهامش الأيسر",
            "Right margin": "الهامش الأيمن",
            "Normal": "عادي",
            "Heading": "عنوان",
            "Heading 1": "العنوان 1",
            "Heading 2": "العنوان 2",
            "Heading 3": "العنوان 3",
            "Heading 4": "الرأس 4",
            "Heading 5": "الرأس 5",
            "Heading 6": "الرأس 6",
            "Heading 7": "الرأس 7",
            "Heading 8": "العنوان 8",
            "Heading 9": "الرأس 9",
            "ZoomLevelTooltip": "مستوى التكبير. انقر أو اضغط لفتح خيارات التكبير/التصغير.",
            "None": "اي",
            "Borders": "الحدود",
            "ShowHiddenMarks Tooltip": "إظهار الأحرف المخفية مثل المسافات وعلامات التبويب وعلامات الفقرات والفواصل (Ctrl + *)",
            "Columns": "الاعمده",
            "Column": "عمود",
            "Page Breaks": "فواصل الصفحات",
            "Section Breaks": "المقطعيه",
            "Link to Previous": "رابط إلى السابق",
            "Link to PreviousTooltip": "ربط هذا القسم برأس القسم السابق أو تذييل",
            "Alternate Text": "نص بديل",
            "The address of this site is not valid. Check the address and try again.": "عنوان هذا الموقع غير صالح. تحقق من العنوان وحاول مرة أخرى.",
            "OK": "موافق",
            "Information": "معلومات",
            "Rich Text Content Control": "التحكم في محتوى النص المنسق",
            "Plain Text Content Control": "التحكم في محتوى النص العادي",
            "Picture Content Control": "التحكم في محتوى الصورة",
            "Combo Box Content Control": "التحكم في محتوى صندوق التحرير والسرد",
            "Drop-Down List Content Control": "التحكم في محتوى القائمة المنسدلة",
            "Date Picker Content Control": "التحكم في محتوى منتقي التاريخ",
            "Check Box Content Control": "التحكم في محتوى خانة الاختيار",
            "Header & Footer": "الرأس والتذييل",
            "Comment": "التعليق",
            "Links": "الصلات",
            "Illustrations": "الرسوم التوضيحيه",
            "Tables": "المناضد",
            "Home": "وطن",
            "Cut": "قص",
            "Copy": "نسخ",
            "Replace": "استبدل",
            "Clipboard": "حافظة",
            "Views": "طرق عرض",
            "Zoom": "التكبير",
            "Zoom In": "تكبير",
            "Zoom Out": "التصغير",
            "One Page": "صفحة واحدة",
            "Page Width": "عرض الصفحة",
            "Show": "عرض",
            "Ruler": "حاكم",
            "Show Bookmark Markers": "إظهار علامات الإشارات المرجعية",
            "View": "منظر",
            "Page Numbers": "أرقام الصفحات",
            "Insert automatic page numbering": "إدراج ترقيم الصفحات تلقائيا",
            "Previous Section": "القسم السابق",
            "Next Section": "القسم التالي",
            "Navigation": "ملاحة",
            "Close": "غلق",
            "Close Header and Footer": "إغلاق الرأس والتذييل",
            "Close header and footer view": "إغلاق عرض الرأس والتذييل",
            "Link to the previous sections header and footer": "الارتباط برأس وتذييل الأقسام السابقة",
            "Picture Format": "تنسيق الصورة",
            "Picture Tools": "أدوات الصور",
            "Adjust image width": "ضبط عرض الصورة",
            "Adjust image height": "ضبط ارتفاع الصورة",
            "Maintain aspect ratio when resizing": "الحفاظ على نسبة العرض إلى الارتفاع عند تغيير الحجم",
            "Add descriptive text for screen readers": "إضافة نص وصفي لقارئات الشاشة",
            "Enter alternate text": "إدخال نص بديل",
            "Adjust image width and height": "ضبط عرض الصورة وارتفاعها",
            "Page Break": "فاصل الصفحة",
            "Pages": "الصفحات",
            "References": "مراجع",
            "Margins": "الهوامش",
            "Narrow": "ضيق",
            "Moderate": "المعتدل",
            "Wide": "واسع",
            "Custom Margins": "الهوامش المخصصة",
            "Orientation": "اتجاه",
            "Portrait": "صوره",
            "Landscape": "المنظر الطبيعي",
            "Size": "حجم",
            "Letter": "رسالة",
            "Legal": "قانوني",
            "Executive": "تنفيذي",
            "A4": "أ 4",
            "A5": "أ 5",
            "Custom Size": "حجم مخصص",
            "One": "واحد",
            "Two": "اثنان",
            "Three": "تلاتة",
            "More Columns": "المزيد من الأعمدة",
            "Breaks": "فواصل",
            "Left Indent": "المسافة البادئة اليسرى",
            "Right Indent": "المسافة البادئة اليمنى",
            "Before Spacing": "قبل التباعد",
            "After Spacing": "بعد التباعد",
            "Layout": "تخطيط",
            "Footnotes": "الحواشي السفليه",
            "Update Table": "تحديث الجدول",
            "PageSetup": "إعداد الصفحة",
            "Indent": "سنن",
            "Spacing": "تباعد",
            "CustomPageSize": "حجم مخصص ...",
            "MoreColumns": "المزيد من الأعمدة...",
            "PageBreak": "فاصل الصفحة",
            "ColumnBreak": "فاصل العمود",
            "Before": "قبل",
            "After": "بعد",
            "LeftIndent": "يسار",
            "LeftIndentTooltip": "تعيين المسافة البادئة اليسرى للفقرة",
            "RightIndent": "يمين",
            "RightIndentTooltip": "تعيين المسافة البادئة اليمنى للفقرة",
            "SpacingBefore": "قبل",
            "SpacingBeforeTooltip": "تعيين التباعد قبل الفقرة",
            "SpacingAfter": "بعد",
            "SpacingAfterTooltip": "تعيين التباعد بعد الفقرة",
            "ParagraphDialogTooltip": "فتح مربع الحوار فقرة",
            "Bookmarks": "الاشارات المرجعيه",
            "Insert Bookmark": "إدراج إشارة مرجعية",
            "All Bookmarks": "جميع الإشارات المرجعية",
            "Show Bookmarks": "إظهار الإشارات المرجعية",
            "Create or manage bookmarks in your document": "إنشاء الإشارات المرجعية أو إدارتها في المستند",
            "View all bookmarks in the document": "عرض جميع الإشارات المرجعية في المستند",
            "Toggle visibility of bookmark markers in the document": "تبديل رؤية علامات الإشارات المرجعية في المستند",
            "New Comment": "تعليق جديد",
            "Add a comment about the current selection": "إضافة تعليق حول التحديد الحالي",
            "Insert a table of contents": "إدراج جدول محتويات",
            "Insert a page break at the current position": "إدراج فاصل صفحة في الموضع الحالي",
            "Review": "استعراض",
            "Previous": "سابق",
            "Next": "مقبل",
            "Delete": "حذف",
            "Delete All": "حذف الكل",
            "Show Comments": "إظهار التعليقات",
            "Tracking": "تتبع",
            "Accept All": "قبول الكل",
            "Reject All": "رفض الكل",
            "Protect": "حمى",
            "Protect Document": "حماية المستند",
            "Read Only": "للقراءة فقط",
            "Encrypt with Password": "التشفير بكلمة مرور",
            "Restrict Access": "تقييد الوصول",
            "Mark as Final": "وضع علامة كنهائي",
            "Insert a comment at the cursor position": "إدراج تعليق في موضع المؤشر",
            "Go to the previous comment": "انتقل إلى التعليق السابق",
            "Go to the next comment": "انتقل إلى التعليق التالي",
            "Delete comments": "حذف التعليقات",
            "Show or hide comments": "إظهار التعليقات أو إخفاؤها",
            "Track changes while editing the document": "تعقب التغييرات أثناء تحرير المستند",
            "Accept all changes in the document": "قبول جميع التغييرات في المستند",
            "Reject all changes in the document": "رفض جميع التغييرات في المستند",
            "Control what types of changes can be made to the document": "التحكم في أنواع التغييرات التي يمكن إجراؤها على المستند",
            "Make the document read-only": "جعل المستند للقراءة فقط",
            "Restrict how users can edit the document": "تقييد كيفية قيام المستخدمين بتحرير المستند",
            "Print Layout": "تخطيط الطباعة",
            "Web Layout": "تخطيط الويب",
            "Toggle document to read only mode": "تبديل المستند إلى وضع القراءة فقط",
            "Navigation Pane": "جزء التنقل",
            "Show or hide the navigation pane": "إظهار جزء التنقل أو إخفاؤه",
            "Grow Font Size": "زيادة حجم الخط (Ctrl+Shift+>)",
            "Shrink Font Size": "تقليص حجم الخط (Ctrl+Shift+<)",
            "Shading": "تظليل",
            "Select": "اختار",
            "Row": "صف",
            "Rows & Columns": "الصفوف والأعمدة",
            "Table Layout": "تخطيط الجدول",
            "Row Above": "الصف أعلاه",
            "Row Below": "الصف أدناه",
            "Column Left": "العمود الأيسر",
            "Column Right": "العمود الأيمن",
            "Cut Tooltip": "قص (Ctrl + X)",
            "Copy Tooltip": "نسخ (Ctrl+C)",
            "100%": "100%",
            "Zoom your document to 100%": "تكبير المستند إلى 100٪",
            "Office2003Default": "Office 2003 الافتراضي",
            "CustomMargins": "هوامش مخصصة...",
            "MarginsTooltip": "اختيار إعدادات هامش الصفحة للمستند",
            "Indent Left": "المسافة البادئة لليسار",
            "Indent Right": "المسافة البادئة اليمنى",
            "Spacing Before": "التباعد قبل",
            "Spacing After": "التباعد بعد",
            "Set the distance between paragraph and left margin": "تعيين المسافة بين الفقرة والهامش الأيسر",
            "Set the distance between paragraph and right margin": "تعيين المسافة بين الفقرة والهامش الأيمن",
            "Set the spacing before the paragraph": "تعيين التباعد قبل الفقرة",
            "Set the spacing after the paragraph": "تعيين التباعد بعد الفقرة",
            "Table Design": "تصميم الجدول",
            "Properties": "خصائص",
            "Show the Table Properties dialog": "إظهار مربع الحوار خصائص الجدول",
            "Alt Text": "النص البديل",
            "Alternative Text": "النص البديل",
            "Enter alt text for this image": "أدخل نصا بديلا لهذه الصورة",
            "Apply": "طبق",
            "Accessibility": "امكانيه الوصول",
            "Add alternative text to the image for accessibility": "إضافة نص بديل إلى الصورة لإمكانية الوصول",
            "File": "ملف",
            "Export": "تصدير",
            "Print": "طبع",
            "Syncfusion Document Text (*.sfdt)": "نص مستند التزامن (*.sfdt)",
            "Word Document (*.docx)": "مستند كلمة (*.docx)",
            "Word Template (*.dotx)": "قالب كلمة (*.dotx)",
            "Plain Text (*.txt)": "نص عادي (*.txt)",
            "Unsupported format": "تنسيق غير مدعوم",
            "BackstageView": "عرض وراء الكواليس",
            "BackstageHeader": "إدارة الملفات",
            "BackstageClose": "غلق",
            "Developer": "المطور",
            "Insert form fields": "إدراج حقول النموذج",
            "Controls": "عناصر التحكم",
            "Insert content controls": "إدراج عناصر تحكم المحتوى",
            "Mapping": "تعيين",
            "Restrict editing": "تقييد التحرير",
            "More Paragraph Options": "المزيد من خيارات الفقرة",
            "More Font Options": "المزيد من خيارات الخطوط",
            "Show/Hide Marks": "إظهار / إخفاء العلامات",
            "All Borders": "جميع الحدود",
            "Outside Borders": "خارج الحدود",
            "Inside Borders": "داخل الحدود",
            "Top Border": "الحدود العلوية",
            "Bottom Border": "الحد السفلي",
            "Left Border": "الحدود اليسرى",
            "Right Border": "الحدود اليمنى",
            "Inside Horizontal Border": "داخل الحدود الأفقية",
            "Inside Vertical Border": "داخل الحدود العمودية",
            "Table Borders": "حدود الجدول",
            "Border Color": "لون الحدود",
            "Border Width": "عرض الحدود",
            "px": "مقصف",
            "SizeTooltip": "اختر حجم ورق للمستند",
            "OrientationTooltip": "اختر اتجاه الصفحة",
            "ColumnsTooltip": "اختر أعمدة المستند",
            "Insert rows and columns": "إدراج صفوف وأعمدة",
            "Select the table": "حدد الجدول",
            "Delete the table": "حذف الجدول",
            "Cell Properties": "خصائص الخلية",
            "Show or hide the rulers": "إظهار المساطر أو إخفاؤها",
            "Show or hide bookmark markers": "إظهار العلامات المرجعية أو إخفاؤها"
        },
        colorpicker: {
            Apply: "تطبيق",
            Cancel: "إلغاء الأمر",
            ModeSwitcher: "مفتاح كهربائي الوضع"
        }
    }
});
_syncfusion_ej2_react_documenteditor__WEBPACK_IMPORTED_MODULE_2__/* .DocumentEditorContainerComponent */ .BdB.Inject(_syncfusion_ej2_react_documenteditor__WEBPACK_IMPORTED_MODULE_2__/* .Toolbar */ .M7E, _syncfusion_ej2_react_documenteditor__WEBPACK_IMPORTED_MODULE_2__/* .Ribbon */ .fHD);
// tslint:disable:max-line-length
const RightToLeftView = ()=>{
    (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(()=>{
        rendereComplete();
    }, []);
    let hostUrl = "https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/";
    let container = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
    let titleBar;
    let toolbarOptions = [
        'New',
        'Open',
        'Separator',
        'Undo',
        'Redo',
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
        container.current.documentEditor.open(JSON.stringify(_data__WEBPACK_IMPORTED_MODULE_8__/* .rtlDocument */ .ao));
        container.current.documentEditor.documentName = "الشروع";
        container.current.documentEditorSettings.showRuler = true;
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
        titleBar = new _title_bar__WEBPACK_IMPORTED_MODULE_3__/* .TitleBar */ .c(document.getElementById("documenteditor_titlebar"), container.current.documentEditor, true, true);
        onLoadDefault();
        titleBar.showButtons(false);
    };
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
            let value = args.item.id;
            switch(value){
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
    };
    const formatSave = (type)=>{
        (0,_syncfusion_ej2_popups__WEBPACK_IMPORTED_MODULE_6__/* .createSpinner */ .GF)({
            target: document.getElementById('container')
        });
        (0,_syncfusion_ej2_popups__WEBPACK_IMPORTED_MODULE_6__/* .showSpinner */ .xc)(document.getElementById('container'));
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
                (0,_syncfusion_ej2_popups__WEBPACK_IMPORTED_MODULE_6__/* .hideSpinner */ .W$)(document.getElementById('container'));
                downloadLink.click();
                document.body.removeChild(downloadLink);
                URL.revokeObjectURL(blobUrl);
            } else {
                console.error('Request failed with status:', http.status);
                (0,_syncfusion_ej2_popups__WEBPACK_IMPORTED_MODULE_6__/* .hideSpinner */ .W$)(document.getElementById('container'));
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
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_buttons__WEBPACK_IMPORTED_MODULE_5__/* .SwitchComponent */ .cl, {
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
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
                        id: "documenteditor_container_body",
                        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_syncfusion_ej2_react_documenteditor__WEBPACK_IMPORTED_MODULE_2__/* .DocumentEditorContainerComponent */ .BdB, {
                            id: "container",
                            ref: container,
                            style: {
                                display: "block"
                            },
                            height: "590px",
                            toolbarMode: "Ribbon",
                            serviceUrl: hostUrl,
                            enableRtl: true,
                            locale: "ar-AE",
                            enableToolbar: true,
                            toolbarItems: toolbarOptions,
                            fileMenuItems: [
                                'New',
                                'Open',
                                {
                                    text: 'تصدير',
                                    id: 'custom_item',
                                    iconCss: 'e-icons e-export',
                                    items: [
                                        {
                                            id: 'sfdt',
                                            text: 'نص مستند التزامن (*.sfdt)'
                                        },
                                        {
                                            id: 'docx',
                                            text: 'مستند كلمة (*.docx)'
                                        },
                                        {
                                            id: 'dotx',
                                            text: 'قالب كلمة (*.dotx)'
                                        },
                                        {
                                            id: 'text',
                                            text: 'نص عادي (*.txt)'
                                        },
                                        {
                                            id: 'pdf',
                                            text: 'مستند PDF (*.pdf)'
                                        },
                                        {
                                            id: 'html',
                                            text: 'لغة ترميز النص التشعبي HTML (*.html)'
                                        },
                                        {
                                            id: 'rtf',
                                            text: 'تنسيق النص المنسق (*.rtf)'
                                        },
                                        {
                                            id: 'md',
                                            text: 'ملف ماركداون (*.md)'
                                        },
                                        {
                                            id: 'odt',
                                            text: 'نص OpenDocument (*.odt)'
                                        },
                                        {
                                            id: 'wordml',
                                            text: 'مستند كلمة XML (*.xml)'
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
                id: "action-description",
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("b", {
                        children: "Right To left"
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                        children: "RTL provides an option to switch the text direction and layout of the editor component from right to left. It improves the user experiences and accessibility for users who use right-to-left languages (Arabic, Farsi, Urdu, etc.). To enable RTL document-editor, set the enableRtl to true."
                    })
                ]
            }),
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                id: "description",
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("p", {
                        children: [
                            "In this example, you can see document-editor right-to-left and the locale set in arabic[locale value is ar-AE]",
                            " "
                        ]
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
                        children: "By default, locale value is en-US. If you want to change the en-US culture to a different culture, you have to change the locale accordingly."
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
                                href: "https://help.syncfusion.com/document-processing/word/word-processor/react/right-to-left/",
                                children: "documentation section."
                            })
                        ]
                    })
                ]
            })
        ]
    });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (RightToLeftView);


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

/***/ 9747:
/***/ (() => {

// extracted by mini-css-extract-plugin

/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, [9858,8120,6676,8763,4176,3958,9770,7717,2704,6188,4666,5508,3940,7619,8566,9744,629,5343,3978,1388,3070,41,2675,6143,4865,8441,1684,7358], () => (__webpack_exec__(2579)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ _N_E = __webpack_exports__;
/******/ }
]);