'use client';
import { useEffect, useRef, useState } from 'react';
import { TitleBar } from '../title-bar';
import '../default.component.css';
import { weblayout } from '../data';
import { DocumentEditorContainerComponent, Toolbar, Ribbon } from '@syncfusion/ej2-react-documenteditor';
import { ButtonComponent, SwitchComponent } from '@syncfusion/ej2-react-buttons';
import { createSpinner, showSpinner, hideSpinner } from '@syncfusion/ej2-popups';
DocumentEditorContainerComponent.Inject(Toolbar, Ribbon);

interface Finding {
    bookmark: string;
    pageNumber: number;
    preview: string;
}

const PARAGRAPHS = [
    {
        bookmark: "Para_Bookmark_1",
        text: "The giant panda, which only lives in China outside of captivity, has captured the hearts of people of all ages across the globe."
    },
    {
        bookmark: "Para_Bookmark_2",
        text: "DNA analysis has put one mystery to rest. It has revealed that while the red panda is a distant relation, the giant panda's closest relative is the spectacled bear from South America."
    },
    {
        bookmark: "Para_Bookmark_3",
        text: "Researchers have recently discovered that the gene responsible for tasting savory or umami flavors, such as meat, is inactive in giant pandas."
    }
];

// tslint:disable:max-line-length
const ContentNavigation = () => {
    let hostUrl: string = "https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/";
    let container = useRef<DocumentEditorContainerComponent>(null);
    let titleBar = useRef<TitleBar>(null) as any;
    const [activeIndex, setActiveIndex] = useState(0);
    const [findings, setFindings] = useState<Finding[]>([]);
    let createBookmarksTimer: ReturnType<typeof setTimeout>;

    useEffect(() => {
        rendereComplete();
        createBookmarksTimer = setTimeout(() => {
            createBookmarks();
        }, 500);
        return (): void => {
            if (createBookmarksTimer) {
                clearTimeout(createBookmarksTimer);
            }
        };
    }, [])

    const onCreate = (): void => {
        if (!container.current)
            return;

        container.current.documentEditor.open(JSON.stringify(weblayout));
        container.current.documentEditor.documentName = "Content Navigation";
        container.current.documentEditorSettings.showRuler = true;
        container.current.documentEditorSettings.showNavigationPane = false;
        container.current.documentEditor.pageOutline = "#E0E0E0";
        container.current.documentEditor.acceptTab = true;
        container.current.documentEditor.resize();

        if (titleBar.current)
            titleBar.current.updateDocumentTitle();

        container.current.documentChange = (): void => {
            container.current.documentEditor.focusIn();
        };
    };

    const rendereComplete = (): void => {
        titleBar.current = new TitleBar(
            document.getElementById("documenteditor_titlebar"),
            container.current.documentEditor,
            true
        );
        titleBar.current.showButtons(false);
    };

    const change = (args): void => {
        if (args.checked) {
            container.current.toolbarMode = 'Ribbon';
        }
        else {
            container.current.toolbarMode = 'Toolbar';
        }
        titleBar.current.showButtons(container.current.toolbarMode != 'Ribbon');
    };

    const getPreview = (text: string) => {
        return text.split(" ").slice(0, 8).join(" ") + "...";
    };

    const createBookmarks = (): void => {
        const editor = container.current?.documentEditor;

        if (!editor) {
            return;
        }

        const data: Finding[] = [];

        PARAGRAPHS.forEach((item) => {
            editor.search.findAll(item.text);

            const results = editor.search.searchResults;

            if (results.length > 0) {
                editor.search.searchResults.index = 0;

                const pageNumber = editor.selection.startPage;

                editor.selection.characterFormat.highlightColor =
                    "Yellow";

                editor.editor.insertBookmark(item.bookmark);

                data.push({
                    bookmark: item.bookmark,
                    pageNumber,
                    preview: getPreview(item.text)
                });
            }

            results.clear();
        });

        editor.selection.moveToDocumentStart();
        editor.isReadOnly = true;

        setFindings(data);
    };

    const navigateToBookmark = (
        bookmark: string,
        index: number
    ) => {
        const editor = container.current?.documentEditor;

        if (!editor) {
            return;
        }

        editor.selection.selectBookmark(bookmark);

        setActiveIndex(index);
    };

    const nextHighlight = () => {
        if (findings.length === 0) {
            return;
        }

        const nextIndex =
            (activeIndex + 1) % findings.length;

        navigateToBookmark(
            findings[nextIndex].bookmark,
            nextIndex
        );
    };

    const fileMenuItemClick = (args): void => {
        if (args.item.id) {
            let value: string = args.item.id;
            switch (value) {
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
    }

    const formatSave = (type: string): void => {
        createSpinner({
            target: document.getElementById('container')
        });
        showSpinner(document.getElementById('container'));
        let format: string = type;
        let url = container.current.documentEditor.serviceUrl + 'Export';
        let http = new XMLHttpRequest();
        http.open('POST', url);
        http.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
        http.responseType = 'blob';

        let sfdt = {
            Content: container.current.documentEditor.serialize(),
            Filename: container.current.documentEditor.documentName,
            Format: '.' + format,
        };

        http.onload = (): void => {
            if (http.status === 200) {
                let responseData = http.response;
                let blobUrl = URL.createObjectURL(responseData);
                let downloadLink = document.createElement('a');
                downloadLink.href = blobUrl;
                downloadLink.download = container.current.documentEditor.documentName + '.' + format.toLowerCase();
                document.body.appendChild(downloadLink);
                hideSpinner(document.getElementById('container'));
                downloadLink.click();
                document.body.removeChild(downloadLink);
                URL.revokeObjectURL(blobUrl);
            } else {
                console.error('Request failed with status:', http.status);
                hideSpinner(document.getElementById('container'));
            }
        };

        http.send(JSON.stringify(sfdt));
    }

    return (
      <div className="control-pane">
        <div className="row">
          <div className="col-lg-10 control-section" id="target">
            <div className="flex-container">
              <label className="switchLabel" htmlFor="toolbarSwitch">Ribbon UI</label>
              <div className="e-message render-mode-info">
                <span className="e-msg-icon render-mode-info-icon" title="Turn OFF to switch from Ribbon to toolbar UI"></span>
              </div>
                <SwitchComponent cssClass="buttonSwitch" id="toolbarSwitch" change={change} checked={true}></SwitchComponent>
            </div>
            <div id="documenteditor_titlebar" className="e-de-ctn-title"></div>
            <div id="documenteditor_container_body">
              <DocumentEditorContainerComponent
                  id="container"
                  ref={container}
                  height="590px"
                  toolbarMode="Ribbon"
                  serviceUrl={hostUrl}
                  enableToolbar={true}
                  created={onCreate}
                  toolbarItems={[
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
                  ]}
                  fileMenuItems={[{
                      text: 'Export',
                      id: 'custom_item',
                      iconCss: 'e-icons e-export',
                      items: [
                          { id: 'sfdt', text: 'Syncfusion Document Text (*.sfdt)' },
                          { id: 'docx', text: 'Word Document (*.docx)' },
                          { id: 'dotx', text: 'Word Template (*.dotx)' },
                          { id: 'text', text: 'Plain Text (*.txt)' },
                          { id: 'pdf', text: 'PDF (*.pdf)' },
                          { id: 'html', text: 'HyperText Markup Language (*.html)' },
                          { id: 'rtf', text: 'Rich Text Format (*.rtf)' },
                          { id: 'md', text: 'Markdown (*.md)' },
                          { id: 'odt', text: 'OpenDocument Text (*.odt)' },
                          { id: 'wordml', text: 'Word XML Document (*.xml)' }
                      ]
                  }, 'Print']}
                  fileMenuItemClick={fileMenuItemClick}
              />
            </div>
          </div>
          <div className="col-lg-2 property-section">
            <div className="property-panel-header"><b>Findings in document</b></div>
            <div className="findings-panel">
                <div className="hits-count">
                    <b>{findings.length} hits</b>
                </div>

                <div className="divider"></div>

                {findings.map((item, index) => (
                    <div
                        key={item.bookmark}
                        className={`finding-card ${activeIndex === index
                            ? "active"
                            : ""
                            }`}
                        onClick={() =>
                            navigateToBookmark(
                                item.bookmark,
                                index
                            )
                        }
                    >
                        <div className="result-page">
                            Page {item.pageNumber}
                        </div>

                        <div className="result-highlight">
                            {item.preview}
                        </div>
                    </div>
                ))}

                <ButtonComponent
                    className="action-button"
                    onClick={nextHighlight}
                >
                    Next Highlight
                </ButtonComponent>
            </div>
        </div>
        {/* Sample Description */}
        <div id="action-description">
        <p>This example demonstrates how to highlight content in a DOCX Editor and navigate between highlighted occurrences through an interactive content navigation experience.</p>
        </div>
        <div id="description">
        <p>This example showcases content navigation capabilities in the Document Editor, including:</p>
        <ul>
          <li>Find and highlight content in the document.</li>
          <li>Create bookmarks and navigate between findings.</li>
          <li>View findings with page numbers and previews in a dedicated pane.</li>
        </ul>
        <p style={{ 'display': 'block' }}> More information about the document editor features can be found in this <a target="_blank" href="https://help.syncfusion.com/document-processing/word/word-processor/react/bookmark">documentation section.</a>
        </p>
        </div>
        <style>
          {`
            .property-panel-header{
                padding-left: 10px;
                padding-bottom: 0px;
            }

            .findings-panel {
              width: 100%;
              height: 100%;
              padding: 0px 10px;
              box-sizing: border-box;
              display: flex;
              flex-direction: column;
            }

            .findings-panel h3 {
              margin: 0;
              font-size: 18px;
              font-weight: 600;
              color: inherit;
            }

            .hits-count {
              margin-top: 12px;
              margin-bottom: 20px;
              font-size: 14px;
            }

            .divider {
              height: 1px;
              background: #e5e7eb;
              margin-bottom: 12px;
            }

            /* Findings */

            .finding-card {
              position: relative;
              padding: 14px 12px 14px 18px;
              margin-bottom: 18px;
              cursor: pointer;
              transition: all 0.2s ease;
            }

            .finding-card::before {
              content: "";
              position: absolute;
              left: 0;
              top: 14px;
              width: 4px;
              height: 48px;
              border-radius: 4px;
              background: #ec4899;
            }

            .finding-card:nth-child(4)::before {
              background: #3b82f6;
            }

            .finding-card:nth-child(5)::before {
              background: #22c55e;
            }

            .finding-card:hover {
              border-radius: 8px;
            }

            .finding-card.active {
              background: rgba(99, 102, 241, 0.15);
              border-radius: 8px;
            }

            .result-page {
              font-size: 18px;
              font-weight: 700;
              margin-bottom: 6px;
            }

            .result-highlight {
              font-size: 14px;
              letter-spacing: .3px;

              display: -webkit-box;
              line-clamp: 2;
              -webkit-line-clamp: 2;
              -webkit-box-orient: vertical;
              overflow: hidden;
            }

            .finding-card:not(:last-of-type) {
              border-bottom: 1px solid #e5e7eb;
              padding-bottom: 18px;
            }

            /* Buttons */

            .action-button {
              height: 52px;
              border: 1px solid #d1d5db;
              border-radius: 10px;
              margin-top: 14px;
              font-size: 16px;
              cursor: pointer;
              transition: all .2s ease;
            }

            .action-button:hover {
              border-color: #9ca3af;
            }

            .action-button:last-child {
              margin-top: 10px;
            }

            /* Optional scrollbar */

            .findings-panel::-webkit-scrollbar {
              width: 6px;
            }

            .findings-panel::-webkit-scrollbar-thumb {
              border-radius: 10px;
            }

            .highlight-link-dialog {
                padding: 10px;
            }

            .dialog-field {
                margin-bottom: 16px;
            }

            .dialog-label {
                display: block;
                margin-bottom: 6px;
                font-weight: 500;
            }

            .dialog-input,
            .dialog-select {
                width: 100%;
                padding: 8px;
                border: 1px solid #dcdcdc;
                border-radius: 4px;
                box-sizing: border-box;
            }

            .highlight-link-dialog-wrapper .e-dlg-header {
                font-weight: 600;
            }

            .highlight-link-dialog-wrapper .e-dlg-content {
                padding: 20px;
            }
          `}
        </style>
      </div>
    </div>
  );
}
export default ContentNavigation;
