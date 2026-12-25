import { useState } from 'react';
import Editor from '@monaco-editor/react';
import {
  Upload,
  FileCode2,
  Code2,
  Save,
  X,
  LoaderCircle,
} from 'lucide-react';

const languages = [
  'javascript',
  'typescript',
  'python',
  'java',
  'cpp',
  'c',
  'csharp',
  'go',
  'rust',
  'php',
  'html',
  'css',
  'json',
];

const extensions = {
  js: 'javascript',
  jsx: 'javascript',
  ts: 'typescript',
  tsx: 'typescript',
  py: 'python',
  java: 'java',
  cpp: 'cpp',
  c: 'c',
  h: 'c',
  cs: 'csharp',
  go: 'go',
  rs: 'rust',
  php: 'php',
  html: 'html',
  css: 'css',
  json: 'json',
};

const MAX_FILE_SIZE = 500 * 1024;

export default function NewReview() {
  const [title, setTitle] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [sourceCode, setSourceCode] = useState(
    '// Write or paste your code here\n\nfunction greet(name) {\n  return "Hello " + name;\n}'
  );
  const [fileName, setFileName] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const lineCount = sourceCode
    ? sourceCode.split('\n').length
    : 0;

  const handleFileUpload = async (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setError('');
    setSuccess('');

    if (file.size > MAX_FILE_SIZE) {
      setError('File size cannot exceed 500 KB.');
      event.target.value = '';
      return;
    }

    const extension = file.name.split('.').pop()?.toLowerCase();

    if (!extension || !extensions[extension]) {
      setError('Unsupported file type. Please upload a supported source-code file.');
      event.target.value = '';
      return;
    }

    try {
      const content = await file.text();

      if (!content.trim()) {
        setError('The selected file is empty.');
        event.target.value = '';
        return;
      }

      setSourceCode(content);
      setFileName(file.name);
      setLanguage(extensions[extension]);
      setSuccess('File loaded successfully.');
    } catch {
      setError('Unable to read the selected file.');
    }

    event.target.value = '';
  };

  const handleSubmit = async () => {
    setError('');
    setSuccess('');

    if (!title.trim()) {
      setError('Please enter a review title.');
      return;
    }

    if (!sourceCode.trim()) {
      setError('Please enter or upload some source code.');
      return;
    }

    if (new Blob([sourceCode]).size > MAX_FILE_SIZE) {
      setError('Source code cannot exceed 500 KB.');
      return;
    }

    setLoading(true);

    try {
      const { supabase } = await import('../lib/supabase.js');

      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();

      if (sessionError || !session) {
        throw new Error('Your session has expired. Please log in again.');
      }

      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000'}/api/submissions`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${session.access_token}`,
          },
          body: JSON.stringify({
            title: title.trim(),
            sourceCode,
            language,
            fileName: fileName || null,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || 'Unable to submit your code.'
        );
      }

      setSuccess('Your code has been saved successfully!');
      setTitle('');
      setFileName('');
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 md:p-10">
      <p className="text-sm font-medium text-[#347C80] mb-2">
        CODE ANALYSIS
      </p>

      <h1 className="text-3xl font-bold text-[#173B46]">
        New Review
      </h1>

      <p className="text-gray-500 mt-2">
        Submit your code for an in-depth AI-powered review.
      </p>

      <div className="mt-8 space-y-6">
        <section className="bg-white border border-[#E7E5DC] rounded-2xl p-5 md:p-7">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-[#EAF2F0]">
              <FileCode2 size={21} className="text-[#347C80]" />
            </div>
            <div>
              <h2 className="font-semibold text-[#173B46]">
                Review details
              </h2>
              <p className="text-sm text-gray-500">
                Give your code review a name.
              </p>
            </div>
          </div>

          <label className="block text-sm font-medium text-[#173B46] mb-2">
            Review title
          </label>

          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            maxLength={100}
            placeholder="e.g. Authentication module review"
            className="w-full border border-[#E7E5DC] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#347C80] focus:ring-2 focus:ring-[#347C80]/10"
          />
        </section>

        <section className="bg-white border border-[#E7E5DC] rounded-2xl p-5 md:p-7">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-[#EAF2F0]">
                <Code2 size={21} className="text-[#347C80]" />
              </div>
              <div>
                <h2 className="font-semibold text-[#173B46]">
                  Source code
                </h2>
                <p className="text-sm text-gray-500">
                  Write code or upload a source file.
                </p>
              </div>
            </div>

            <label className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#347C80] text-[#347C80] text-sm font-medium cursor-pointer hover:bg-[#EAF2F0] transition">
              <Upload size={17} />
              Upload file
              <input
                type="file"
                accept=".js,.jsx,.ts,.tsx,.py,.java,.cpp,.c,.h,.cs,.go,.rs,.php,.html,.css,.json"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          </div>

          {fileName && (
            <div className="flex items-center justify-between gap-3 bg-[#F3F6F4] rounded-lg px-3 py-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-[#173B46] min-w-0">
                <FileCode2 size={16} className="shrink-0" />
                <span className="truncate">{fileName}</span>
              </div>
              <button
                type="button"
                onClick={() => setFileName('')}
                className="text-gray-500 hover:text-red-500"
                aria-label="Remove uploaded file name"
              >
                <X size={17} />
              </button>
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3">
            <label className="text-sm font-medium text-[#173B46]">
              Programming language
            </label>

            <select
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
              className="border border-[#E7E5DC] rounded-lg px-3 py-2 text-sm bg-white outline-none focus:border-[#347C80]"
            >
              {languages.map((item) => (
                <option key={item} value={item}>
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div className="overflow-hidden rounded-xl border border-[#263943]">
            <Editor
              height="430px"
              language={language}
              value={sourceCode}
              onChange={(value) => {
                setSourceCode(value || '');
                setFileName('');
              }}
              theme="vs-dark"
              options={{
                minimap: { enabled: false },
                fontSize: 14,
                lineNumbers: 'on',
                scrollBeyondLastLine: false,
                automaticLayout: true,
                tabSize: 2,
                padding: { top: 16 },
                wordWrap: 'on',
              }}
            />
          </div>

          <div className="flex flex-wrap justify-between gap-2 mt-3 text-xs text-gray-500">
            <span>{sourceCode.length.toLocaleString()} characters</span>
            <span>{lineCount} lines</span>
            <span>Maximum 500 KB</span>
          </div>
        </section>

        {error && (
          <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {success && (
          <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
            {success}
          </div>
        )}

        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleSubmit}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#173B46] px-6 py-3 text-sm font-medium text-white hover:bg-[#245361] disabled:opacity-60 disabled:cursor-not-allowed transition"
          >
            {loading ? (
              <>
                <LoaderCircle size={17} className="animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save size={17} />
                Save code submission
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
