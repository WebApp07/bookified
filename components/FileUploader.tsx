'use client';

import React, { useCallback, useState } from 'react';
import { Control, FieldPath, FieldValues, useController } from 'react-hook-form';
import { LucideIcon, X, FileText, Image as ImageIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from '@/components/ui/form';
import { Button } from '@/components/ui/button';

interface FileUploaderProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
  acceptTypes: string[];
  icon: LucideIcon;
  placeholder: string;
  hint: string;
  disabled?: boolean;
}

const FileUploader = <T extends FieldValues>({
  control,
  name,
  label,
  acceptTypes,
  icon: Icon,
  placeholder,
  hint,
  disabled,
}: FileUploaderProps<T>) => {
  const {
    field: { onChange, value, name: fieldName },
  } = useController({
    control,
    name,
  });

  const [preview, setPreview] = useState<string | null>(null);

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        onChange(file);
        if (file.type.startsWith('image/')) {
          setPreview(URL.createObjectURL(file));
        } else {
          setPreview(null);
        }
      }
    },
    [onChange]
  );

  const removeFile = useCallback(() => {
    onChange(undefined);
    setPreview(null);
  }, [onChange]);

  const isImage = value?.type?.startsWith('image/');
  const isPdf = value?.type === 'application/pdf';

  return (
    <FormItem className="w-full">
      <FormLabel className="form-label">{label}</FormLabel>
      <FormControl>
        <div
          className={cn(
            "relative flex flex-col items-center justify-center w-full min-h-[160px] border-2 border-dashed rounded-2xl transition-all",
            value 
              ? "border-[#212a3b] bg-[#212a3b]/5" 
              : "border-[rgba(33,42,59,0.12)] bg-white hover:border-[#212a3b]/30",
            disabled && "opacity-50 cursor-not-allowed"
          )}
        >
          {value ? (
            <div className="flex flex-col items-center p-6 w-full text-center">
              {preview ? (
                <div className="relative w-24 h-32 mb-4 rounded-lg overflow-hidden shadow-md">
                  <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                </div>
              ) : isPdf ? (
                <div className="flex items-center justify-center w-16 h-16 mb-4 rounded-xl bg-[#212a3b]/10 text-[#212a3b]">
                  <FileText size={32} />
                </div>
              ) : (
                <div className="flex items-center justify-center w-16 h-16 mb-4 rounded-xl bg-[#212a3b]/10 text-[#212a3b]">
                   <Icon size={32} />
                </div>
              )}
              
              <p className="text-sm font-bold text-[#212a3b] truncate max-w-[200px]">
                {value.name}
              </p>
              <p className="text-xs text-[#3d485e] mt-1">
                {(value.size / (1024 * 1024)).toFixed(2)} MB
              </p>
              
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="mt-4 text-red-500 hover:text-red-600 hover:bg-red-50"
                onClick={removeFile}
                disabled={disabled}
              >
                <X size={16} className="mr-2" />
                Remove File
              </Button>
            </div>
          ) : (
            <label className="flex flex-col items-center justify-center w-full h-full p-6 cursor-pointer">
              <div className="flex items-center justify-center w-12 h-12 mb-4 rounded-full bg-[#212a3b]/5 text-[#212a3b]">
                <Icon size={24} />
              </div>
              <p className="text-sm font-bold text-[#212a3b] mb-1">
                {placeholder}
              </p>
              <p className="text-xs text-[#3d485e]">
                {hint}
              </p>
              <input
                type="file"
                className="hidden"
                accept={acceptTypes.join(',')}
                onChange={handleFileChange}
                disabled={disabled}
              />
            </label>
          )}
        </div>
      </FormControl>
      <FormMessage />
    </FormItem>
  );
};

export default FileUploader;
