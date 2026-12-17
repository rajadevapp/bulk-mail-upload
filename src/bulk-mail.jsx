
import { useState } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Link ,useNavigate} from "react-router-dom";
import Nav from './nav';
import * as XLSX from 'xlsx'
import SuccessPopup from "./successPop";
import api from "./service/api";
import ErrorPopup from "./errorPopup";

export default function FileUpload() {
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState(null);
  const [successPopup, setSuccessPopup] = useState(false);
  const[errorPopup, setErrorPopup] = useState(false);
  const [message,setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    subject: ""
  });

  const navigate = useNavigate();
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const editor = useEditor({
    extensions: [StarterKit],
    content: "<p>Enter your email body content here...</p>",
    immediatelyRender: false,
    onUpdate: ({ editor }) => {
      setContent(editor.getHTML());
    },
  });
  if (!editor) return null;


  const tools = [
    {
      label: "B",
      action: () => editor.chain().focus().toggleBold().run(),
      active: editor.isActive("bold"),
    },
    {
      label: "I",
      action: () => editor.chain().focus().toggleItalic().run(),
      active: editor.isActive("italic"),
    },
    {
      label: "H1",
      action: () =>
        editor.chain().focus().toggleHeading({ level: 1 }).run(),
      active: editor.isActive("heading", { level: 1 }),
    },
    {
      label: "H2",
      action: () =>
        editor.chain().focus().toggleHeading({ level: 2 }).run(),
      active: editor.isActive("heading", { level: 2 }),
    },
    {
      label: "• List",
      action: () => editor.chain().focus().toggleBulletList().run(),
      active: editor.isActive("bulletList"),
    },
    {
      label: "1. List",
      action: () => editor.chain().focus().toggleOrderedList().run(),
      active: editor.isActive("orderedList"),
    },
    {
      label: "Quote",
      action: () => editor.chain().focus().toggleBlockquote().run(),
      active: editor.isActive("blockquote"),
    },
    {
      label: "Undo",
      action: () => editor.chain().focus().undo().run(),
      active: false,
    },
    {
      label: "Redo",
      action: () => editor.chain().focus().redo().run(),
      active: false,
    },
  ];

  const handleFile = (event) => {
    const selectedFile = event.target.files?.[0];

    if (!selectedFile) {
      console.log('No file selected');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const data = e.target.result;
      const workbook = XLSX.read(data, { type: 'binary' });
      const sheetName = workbook.SheetNames[0];
      const workSheet = workbook.Sheets[sheetName];
      const list = XLSX.utils.sheet_to_json(workSheet, { header: 'A' });
      const emailList = list.map((item) => { return item.A });
      setFormData({
        ...formData,
        email_list: emailList,
      });
    }
    reader.readAsBinaryString(selectedFile)
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessPopup(false);
    setErrorPopup(false);
    setLoading(true);
    setErrors({});

    formData.body = content;
    console.log('formData: ', formData);

    if(!formData.email_list){
      console.log('Email file is required');
      setErrors({
        ...errors,
        file:'Email file is required'
      });
    }
    

    setLoading(true);

    try {
        const response = await api.post('/bulk-mail/save', formData);

        const result = response.data;
      console.log(result);
        setMessage(result.message);
        if (result.success) {
            setSuccessPopup(true);
            setContent(null);
            setFormData({subject:'', email_list:[]});
            e.target.reset();

            navigate('/bulk-mail');
        }else{
          console.log(result);
          setErrorPopup(true);
        }
    } catch (error) {
        console.log('bulk mail error:', error.message);
        setErrors({
            backend: 'Unable to connect to server'
        });

    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Nav />
      {successPopup && <SuccessPopup message={message} />}
      {errorPopup && <ErrorPopup message={message} />}
      <main className="flex justify-center px-4 md:px-6 py-10">
        <div className="w-full max-w-5xl bg-white rounded-xl shadow-lg border border-gray-200 p-5 md:p-8">

          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Mail Upload
          </h2>

          <p className="text-sm text-gray-500 mb-6">
            Please enter your details below.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6" encType="">

            {/* Subject */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Subject
              </label>

              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Enter your Subject"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
              />
            </div>

            {/* Body Content */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Body Content
              </label>

              <div className="border border-gray-200 rounded-lg overflow-hidden">

                {/* Editor Toolbar */}
                <div className="flex flex-wrap items-center gap-1 p-2 bg-gray-50 border-b border-gray-200">

                  {tools.map((tool, index) => (
                    <button
                      key={index}
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={tool.action}
                      className={`px-3 py-2 cursor-pointer rounded-md text-sm font-semibold transition
                ${tool.active
                          ? "bg-rose-100 text-rose-700"
                          : "text-gray-600 hover:bg-gray-200"
                        }`}
                    >
                      {tool.label}
                    </button>
                  ))}

                </div>

                {/* Editor Content */}
                <div className="p-4 md:p-5 min-h-[400px]">
                  <EditorContent
                    editor={editor}
                    className="min-h-[360px] text-gray-700
              [&_.tiptap]:min-h-[360px]
              [&_.tiptap]:outline-none
              [&_.tiptap_p]:my-2
              [&_.tiptap_h1]:text-2xl
              [&_.tiptap_h1]:font-bold
              [&_.tiptap_h2]:text-xl
              [&_.tiptap_h2]:font-bold
              [&_.tiptap_ul]:list-disc
              [&_.tiptap_ul]:pl-6
              [&_.tiptap_ol]:list-decimal
              [&_.tiptap_ol]:pl-6
              [&_.tiptap_blockquote]:border-l-4
              [&_.tiptap_blockquote]:border-rose-400
              [&_.tiptap_blockquote]:pl-4"
                  />
                </div>

              </div>
            </div>

            {/* File Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Choose File
              </label>

              <input
                type="file"
                onChange={handleFile}
                className="block w-full text-sm text-gray-600
          file:mr-4 file:py-2.5 file:px-4
          file:rounded-lg file:border-0
          file:bg-rose-50 file:text-rose-600
          file:font-semibold
          hover:file:bg-rose-100
          border border-gray-300 rounded-lg cursor-pointer"
              />
            </div>
            {errors.file && <p className="text-red-600 mt-1" >{errors.file}</p>}
            <div className="relative">
              <Link to="/sample-email.xlsx" target="_blank" className="text-sm font-bold text-rose-600 absolute right-0 bottom-0">
                  Sample file 
              </Link>
            </div>
            {/* Buttons */}
            <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-2">
            <button
            type="submit"
            disabled={loading}
            className="w-full cursor-pointer bg-rose-600 hover:bg-rose-700
                disabled:bg-rose-400 disabled:cursor-not-allowed
                text-white font-semibold py-2.5 rounded-lg
                transition duration-200 flex items-center justify-center gap-2"
        >
            {loading ? (
                <>
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    Submitting...
                </>
            ) : (
                "Submit"
            )}
        </button>

            </div>

          </form>
        </div>
      </main>

    </div>
  );
}
