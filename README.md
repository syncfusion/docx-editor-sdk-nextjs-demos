# ej2-documenteditor-react-nextjs-samples

Repository for Document Editor Next JS sample browser

## Overview
A Next.js Sample Browser for the DOCX Editor component, demonstrating seamless integration and compatibility of the Syncfusion React DOCX Editor component with the Next.js framework. The sample browser showcases various features of the DOCX Editor component, such as bindUI-to-document, mail-merge, track-changes, and document-protection, in a Next.js environment with server-side rendering and static site generation capabilities.

To create a new Next.js application with  DOCX Editor, refer to the [Syncfusion Next.js Getting Started Documentation](https://help.syncfusion.com/document-processing/word/word-processor/react/nextjs-getting-started).

## Prerequisites

* Node.js 18.17 or later.

* The application is compatible with macOS, Windows, and Linux operating systems.

## Installing

Use the below command to install all dependent packages.

```
npm install
```

## Run the Sample Browser

### Development Mode

To run the sample browser in development mode, use the following command. This command will hot-reload the sample changes in the browser, so you don't need to rerun the command after making changes to the sample files.

```
npm run dev
```
> If you are adding new samples or components, you need to rerun this command to generate locale, and common sample configurations.

### Production Mode

Use the commands below to build the sample browser in production mode. These commands compile the source files and run the sample browser faster in the browser. If you make any changes to the sample file, you need to run the commands below again.

```
npm run build

npm run start
```

## Next.js Sample Configuration

### Adding your component and sample folder

* In the Next.js sample browser, we utilize the built-in [app router](https://nextjs.org/docs/app/building-your-application/routing/defining-routes) for sample navigation. Therefore, it's necessary to create a folder for each control in the "src/app/[theme]/" location. For instance, if you're adding a DOCX Editor control, create a folder named "document-editor" in the "src/app/[theme]/" location.

1. Create a folder for the DOCX Editor component in `src/app/[theme]/`, e.g., `src/app/[theme]/document-editor/`.
2. Inside the `document-editor` folder, create a subfolder for each sample, e.g., `default`, `advanced-exporting`, or `auto-save`.
3. Add a `page.tsx` file in each sample folder to define the sample component.

```
src
  └── app
      └── [theme]
          └── document-editor
              └── default
                  └── page.tsx
              └── advanced-exporting
                  └── page.tsx
```

> Do not use whitespace at any cause in folder’s name. Use “-” instead of space.

### Adding the sample code

Add the sample component `page.tsx` file to the sample folder. The following steps need to be considered when creating a sample:

 * Add the `use client` directive at the top of the file to render our components on the client side.
 * Ensure that the sample tag is enclosed within the "control-section" div.
 * For all samples, a description needs to be added. Place the sample description within a div tag with the id set to **description**.

Example `page.tsx`:
```javascript
'use client';
import { DocumentEditorContainerComponent } from '@syncfusion/ej2-react-documenteditor';

const Default = () => {
  return (
    <div className='control-pane'>
      <div className='control-section'>
        <DocumentEditorContainerComponent />
      </div>
      <div id="description">
        This sample demonstrates the default rendering of the Syncfusion DOCX Editor component in a Next.js application.
      </div>
    </div>
  );
};

export default Default;
```
Refer this [sample](https://gitea.syncfusion.com/essential-studio/ej2-documenteditor-react-nextjs-samples/src/branch/development/src/app/%5Btheme%5D/document-editor/default/page.tsx) for an example.

### Adding property section

To add  the "property pane”  in the sample, use the `PropertyPane` tag from "@/common/property-pane". Configure your sample properties as like below code snippet.

```
import PropertyPane from '@/common/property-pane';

<PropertyPane title='Properties'>
                <table id="property" title="Properties" className='property-panel-table' style={{ width: '100%' }}>
                <tbody>
                    <tr>
                        <td style={{ width: '30%' }}>
                            <div className="col-md-4" style={{ paddingTop: "8px" }}>
                                GridLines
                    </div>
                        </td>
                        <td style={{ width: '70%', paddingRight: '10px' }}>
                            <div>
                                <select id="ddl" name="ddl" onChange={this.change.bind(this)} className="form-control" style={{ padding: "6px" }} ref={d => this.dropElement = d}>
                                    <option value="default">Default</option>
                                    <option value="both">Both</option>
                                    <option value="none">None</option>
                                    <option value="horizontal">Horizontal</option>
                                    <option value="vertical">Vertical</option>
                                </select>
                            </div>
                        </td>
                    </tr>
                </tbody>
                </table>
            </PropertyPane>

```
Refer the [PropertyPane sample](https://github.com/syncfusion/ej2-nextjs-react-samples/blob/master/src/app/%5Btheme%5D/grid/adaptive-layout/page.tsx) for propertyPane example.

**Fields Description:**

 * _path :_ Specifies the sample router path. Path must be same as "componentName/sampleFolderName".
  
 * _component :_ Specifies the name of the sample component.
  
 * _name :_ Specifies the sample name to be displayed.
  
 * _order :_ Specifies the order in which sample to be displayed.
  
 * _category :_ Specifies the sample category.

> set **hideOnDevice** as true if you want to hide a sample in devices.

## Configure Sample List

* Create a file called config.tsx in the control folder. For instance, if you're adding a DOCX Editor control, create a file named "config.tsx" in the "src/app/[theme]/document-editor/" location.

* Add your sampleOrder array in the config file as like below

```js
export const DocumentEditorSampleOrder: Object = [
    { 
      'path': 'document-editor/default', 
      'name': 'Default Functionalities', 
      'component': 'Default', 
      'order': '01',
      'category': 'Document Editor', 
      'description': 'The Document Editor component is used to create, edit, view, and print Word documents in web applications.', 
      'api': '{"DocumentEditor":["isReadOnly","enableAllModules","acceptTab","documentName","pageOutline","selection","editor","editorHistory","enableLocalPaste","pageCount","zoomFactor","documentChange","viewChange","selectionChange","requestNavigate","contentChange","open","print","openBlank","focusIn","save","showDialog","showOptionsPane","fitPage","getStyleNames","resize","scrollToPage"],"Selection":["contextType","characterFormat","paragraphFormat","sectionFormat","cellFormat","imageFormat","goToPage","goToHeader","goToFooter","closeHeaderFooter"],"SelectionCharacterFormat":["bold","italic","underline","fontFamily","fontSize","fontColor","highlightColor","strikethrough","baselineAlignment"],"SelectionParagraphFormat":["textAlignment","lineSpacing","styleName"],"SelectionSectionFormat":["differentFirstPage","differentOddAndEvenPages","headerDistance","footerDistance"],"SelectionCellFormat":["topMargin","bottomMargin","leftMargin","rightMargin","verticalAlignment","background"],"SelectionImageFormat":["width","height","resize"],"Editor":["insertImage","toggleBold","toggleItalic","toggleUnderline","toggleStrikethrough","toggleSubscript","toggleSuperscript","toggleTextAlignment","increaseIndent","decreaseIndent","applyNumbering","applyBullet","applyStyle","clearList","clearFormatting","canMergeCells","mergeCells","applyBorders","insertPageNumber","insertTableOfContents","insertRow","insertColumn","deleteRow","deleteColumn"],"EditorHistory":["undo","redo","canUndo","canRedo"]}' },
];
```

* By default, it displays the component sample alone in the source tab content. If you want to display multiple files, such as a styles file in the source tab, you can add the path and display name in the `soruceFiles` property to the `config.tsx` file, which is placed for the corresponding component. We need to add a basePath '/nextjs/demos/' in the sourceFiles path value, like below:

```js
  {
    'path': 'document-editor/overview', 'component': 'OverView', 'name': 'Overview', 
    'sourceFiles': [
        { 'displayName': 'overview.tsx', 'path': '/nextjs/demos/src/document-editor/overview/page.tsx' 
        }, 
        { 'displayName': 'overview.css', 'path': '/nextjs/demos/src/document-editor/overview/document-editor-overview.css' 
        }
    ]
  }
```

* Add your samples in `samplelist.tsx` located in “/src/common” folder.

 1. Import your sampleOrder array from the component config file.
 2. Add your samples in samplesList as like below

```js
import { DocumentEditorSampleOrder } from '@/app/[theme]/document-editor/config';

export let samplesList: any = [
    {
        'name': 'Document Editor', 'category': 'File Viewers & Editors', 'order': '04', 'path': 'document-editor', 'samples': DocumentEditorSampleOrder
    },
];
```

### Adding your control dependency

Add your dependency in `package.json` file inside the dependencies.

> Here, '\*' Specifies that install the latest published package from the online. '\*' is recommended for Syncfusion packages.

```
"dependencies": {
        "@syncfusion/ej2-react-documenteditor": "*"
},
```

### Adding Images

* Add your images in the `public/images` folder. For instance, if you're adding a DOCX Editor control, create a folder named "document-editor" in the "public/images" location. Then add your images to the "document-editor" folder.

```
public
  └── images
      └── document-editor
          └── document-editor-overview.png
```

* You can utilize the [Next.js Image component](https://nextjs.org/docs/pages/api-reference/components/image) to render the images in the sample. Refer to the below code snippet to display the image in the sample.

```js
import Image from 'next/image';
import { base_path } from '@/common/utils';

function Default() {
  return (
    <div>
      <Image src={`${base_path}/images/document-editor/document-editor-overview.png`} alt="DOCX Editor Overview" width={500} height={300} />
    </div>
  );
}
```

* If you don't want to set the width and height of the image in the element, import the image and set the src value without specifying width and height.

```js
import Image from 'next/image';
import emptyRecordImage from '@/images/grid/emptyRecordTemplate.svg';

function Default() {
  return (
    <div>
      <Image src={emptyRecordImage} alt="Empty Record" />
    </div>
  );
}
```