'use client';

import React from 'react';
import { voiceOptions, voiceCategories } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';

interface VoiceSelectorProps {
  value?: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

const VoiceSelector = ({ value, onChange, disabled }: VoiceSelectorProps) => {
  return (
    <div className="space-y-6">
      {Object.entries(voiceCategories).map(([category, voiceKeys]) => (
        <div key={category} className="space-y-3">
          <h4 className="text-sm font-semibold uppercase tracking-wider text-[#3d485e]">
            {category} Voices
          </h4>
          <RadioGroup
            value={value}
            onValueChange={onChange}
            disabled={disabled}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {voiceKeys.map((key) => {
              const voice = voiceOptions[key as keyof typeof voiceOptions];
              const isSelected = value === key;

              return (
                <div key={key}>
                  <RadioGroupItem
                    value={key}
                    id={key}
                    className="sr-only"
                  />
                  <Label
                    htmlFor={key}
                    className={cn(
                      "flex flex-col items-start p-4 rounded-xl border-2 transition-all cursor-pointer",
                      isSelected
                        ? "border-[#212a3b] bg-[#212a3b]/5 shadow-sm"
                        : "border-[rgba(33,42,59,0.08)] bg-white hover:border-[rgba(33,42,59,0.2)]",
                      disabled && "opacity-50 cursor-not-allowed"
                    )}
                  >
                    <div className="flex items-center justify-between w-full mb-1">
                      <span className="font-bold text-[#212a3b]">{voice.name}</span>
                      {isSelected && (
                        <div className="h-2 w-2 rounded-full bg-[#212a3b]" />
                      )}
                    </div>
                    <span className="text-xs text-[#3d485e] leading-relaxed">
                      {voice.description}
                    </span>
                  </Label>
                </div>
              );
            })}
          </RadioGroup>
        </div>
      ))}
    </div>
  );
};

export default VoiceSelector;
