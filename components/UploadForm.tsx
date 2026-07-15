"use client"

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Upload, Image as ImageIcon, X } from "lucide-react";

const formSchema = z.object({
  title: z.string().min(1, "Title is required"),
  author: z.string().min(1, "Author is required"),
  pdf: z.any().refine((file) => file, "PDF is required"),
  cover: z.any().optional(),
  voice: z.string().min(1, "Voice is required"),
});

export const LoadingOverlay = () => (
  <div className="loading-wrapper">
    <div className="loading-shadow-wrapper">
      <div className="loading-shadow">
        <div className="loading-animation">⏳</div>
        <p className="loading-title">Synthesizing your book...</p>
      </div>
    </div>
  </div>
);

export const UploadForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      author: "",
      voice: "",
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    setIsLoading(true);
    console.log(values);
    // Simulate loading
    setTimeout(() => setIsLoading(false), 3000);
  };

  return (
    <>
      {isLoading && <LoadingOverlay />}
      <div className="new-book-wrapper">
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          {/* PDF Upload */}
          <div className="space-y-2">
            <Label className="form-label">Upload Book PDF</Label>
            <div className="upload-dropzone">
              <Input type="file" accept=".pdf" className="hidden" id="pdf-upload" onChange={(e) => form.setValue("pdf", e.target.files?.[0])} />
              <Label htmlFor="pdf-upload" className="cursor-pointer flex flex-col items-center gap-2">
                <Upload className="w-8 h-8 text-gray-400" />
                <span className="text-gray-600">Click to upload PDF</span>
                <span className="text-sm text-gray-400">PDF file (max 50MB)</span>
              </Label>
            </div>
          </div>

          {/* Cover Image Upload */}
          <div className="space-y-2">
            <Label className="form-label">Upload Book Cover Image</Label>
            <div className="upload-dropzone">
              <Input type="file" accept="image/*" className="hidden" id="cover-upload" onChange={(e) => form.setValue("cover", e.target.files?.[0])} />
              <Label htmlFor="cover-upload" className="cursor-pointer flex flex-col items-center gap-2">
                <ImageIcon className="w-8 h-8 text-gray-400" />
                <span className="text-gray-600">Click to upload cover image</span>
                <span className="text-sm text-gray-400">Leave empty to auto-generate from PDF</span>
              </Label>
            </div>
          </div>

          {/* Title Input */}
          <div className="space-y-2">
            <Label htmlFor="title" className="form-label">Title</Label>
            <Input id="title" {...form.register("title")} className="form-input" placeholder="ex: Rich Dad Poor Dad" />
          </div>

          {/* Author Input */}
          <div className="space-y-2">
            <Label htmlFor="author" className="form-label">Author Name</Label>
            <Input id="author" {...form.register("author")} className="form-input" placeholder="ex: Robert Kiyosaki" />
          </div>

          {/* Voice Selector */}
          <div className="space-y-2">
            <Label className="form-label">Choose Assistant Voice</Label>
            <RadioGroup onValueChange={(value) => form.setValue("voice", value)} className="grid grid-cols-2 gap-4">
              {["Dave", "Daniel", "Chris", "Rachel", "Sarah"].map((voice) => (
                <div key={voice} className={`voice-selector-option ${form.watch("voice") === voice ? "voice-selector-option-selected" : ""}`}>
                  <RadioGroupItem value={voice} id={voice} className="hidden" />
                  <Label htmlFor={voice} className="cursor-pointer w-full text-center py-4">{voice}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          <Button type="submit" className="form-btn">
            Begin Synthesis
          </Button>
        </form>
      </div>
    </>
  );
};
