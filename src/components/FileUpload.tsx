import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Upload, FileText, Image, X, CheckCircle, Brain } from "lucide-react";

interface UploadedFile {
  id: string;
  name: string;
  type: string;
  size: number;
  preview?: string;
}

const FileUpload = () => {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const { toast } = useToast();

  const handleFiles = useCallback((fileList: FileList) => {
    const newFiles: UploadedFile[] = [];
    
    for (let i = 0; i < fileList.length; i++) {
      const file = fileList[i];
      const id = Date.now() + i;
      
      // Create preview for images
      let preview: string | undefined;
      if (file.type.startsWith('image/')) {
        preview = URL.createObjectURL(file);
      }
      
      newFiles.push({
        id: id.toString(),
        name: file.name,
        type: file.type,
        size: file.size,
        preview
      });
    }
    
    setFiles(prev => [...prev, ...newFiles]);
    toast({
      title: "Files uploaded successfully",
      description: `${newFiles.length} file(s) added for analysis.`,
    });
  }, [toast]);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  }, [handleFiles]);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(e.target.files);
    }
  }, [handleFiles]);

  const removeFile = useCallback((id: string) => {
    setFiles(prev => {
      const file = prev.find(f => f.id === id);
      if (file?.preview) {
        URL.revokeObjectURL(file.preview);
      }
      return prev.filter(f => f.id !== id);
    });
  }, []);

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileIcon = (type: string) => {
    if (type.startsWith('image/')) return <Image className="w-5 h-5" />;
    return <FileText className="w-5 h-5" />;
  };

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Upload Your Medical Documents</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Upload blood reports, MRI scans, X-rays, and other medical documents. Our AI will analyze them for accurate diagnosis.
            </p>
          </div>

          {/* Upload Area */}
          <Card className="p-8 mb-8 bg-gradient-card border-2 border-dashed border-primary/20 hover:border-primary/40 transition-colors">
            <div
              className={`text-center ${dragActive ? 'bg-primary/5' : ''} p-8 rounded-lg transition-colors`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <div className="mb-6">
                <div className="p-4 bg-primary/10 rounded-full w-20 h-20 mx-auto mb-4">
                  <Upload className="w-12 h-12 text-primary mx-auto" />
                </div>
                <h3 className="text-2xl font-semibold mb-2">Drag & Drop Files Here</h3>
                <p className="text-muted-foreground mb-4">or click to browse your files</p>
              </div>
              
              <input
                type="file"
                multiple
                accept=".pdf,.jpg,.jpeg,.png,.dcm,.txt,.doc,.docx"
                onChange={handleInputChange}
                className="hidden"
                id="file-upload"
              />
              
              <label htmlFor="file-upload">
                <Button variant="medical" size="lg" className="cursor-pointer">
                  <Upload className="w-5 h-5 mr-2" />
                  Choose Files
                </Button>
              </label>
              
              <p className="text-sm text-muted-foreground mt-4">
                Supported formats: PDF, JPG, PNG, DICOM, TXT, DOC, DOCX
              </p>
            </div>
          </Card>

          {/* Uploaded Files */}
          {files.length > 0 && (
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4 flex items-center">
                <CheckCircle className="w-5 h-5 mr-2 text-green-600" />
                Uploaded Files ({files.length})
              </h3>
              <div className="space-y-3">
                {files.map((file) => (
                  <div key={file.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      {file.preview ? (
                        <img src={file.preview} alt={file.name} className="w-12 h-12 object-cover rounded" />
                      ) : (
                        <div className="p-2 bg-primary/10 rounded">
                          {getFileIcon(file.type)}
                        </div>
                      )}
                      <div>
                        <p className="font-medium">{file.name}</p>
                        <p className="text-sm text-muted-foreground">{formatFileSize(file.size)}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => removeFile(file.id)}>
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 flex justify-center">
                <Button variant="hero" size="lg">
                  <Brain className="w-5 h-5 mr-2" />
                  Analyze Documents
                </Button>
              </div>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
};

export default FileUpload;