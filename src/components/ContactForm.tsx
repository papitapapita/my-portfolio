"use client";

import { useForm, ValidationError } from "@formspree/react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { Content } from "@/content/en";

interface ContactFormProps {
  text: Content["contact"];
  services: Content["services"]["items"];
}

const fieldStyles = "flex flex-col gap-1 leading-snug";

export function ContactForm({ text, services }: ContactFormProps) {
  const [topic, setTopic] = useState("");
  const [state, handleSubmit, resetSubmission] = useForm("mblaeplr");
  const formRef = useRef<HTMLFormElement>(null);

  // `state` only reflects the result after the next render, so the form
  // reacts to it here instead of reading it right after submitting.
  useEffect(() => {
    if (state.succeeded) {
      formRef.current?.reset();
      setTopic("");
    }
  }, [state.succeeded]);

  // Hide the previous result as soon as the visitor starts a new message
  const clearResult = () => {
    if (state.succeeded || state.errors) {
      resetSubmission();
    }
  };

  const topics = [
    { id: "job", title: text.job },
    ...services,
    { id: "other", title: text.other },
  ];

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      onInput={clearResult}
      className="flex flex-col gap-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className={fieldStyles}>
          <label htmlFor="firstname">{text.firstName}</label>
          <Input
            id="firstname"
            name="firstname"
            type="text"
            autoComplete="given-name"
            required
          />
          <ValidationError field="firstname" errors={state.errors} />
        </div>
        <div className={fieldStyles}>
          <label htmlFor="lastname">{text.lastName}</label>
          <Input
            id="lastname"
            name="lastname"
            type="text"
            autoComplete="family-name"
          />
          <ValidationError field="lastname" errors={state.errors} />
        </div>
        <div className={fieldStyles}>
          <label htmlFor="email">{text.email}</label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
          />
          <ValidationError field="email" errors={state.errors} />
        </div>
        <div className={fieldStyles}>
          <label htmlFor="phone">{text.phone}</label>
          <Input id="phone" name="phone" type="tel" autoComplete="tel" />
          <ValidationError field="phone" errors={state.errors} />
        </div>
      </div>

      <div className={fieldStyles}>
        <span id="topic-label">{text.topic}</span>
        <Select
          name="service"
          value={topic}
          onValueChange={(value) => {
            setTopic(value);
            clearResult();
          }}
        >
          <SelectTrigger
            id="topic"
            aria-labelledby="topic-label topic"
            className="w-full"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {topics.map((item) => (
              <SelectItem key={item.id} value={item.id}>
                {item.title}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className={fieldStyles}>
        <label htmlFor="message">{text.message}</label>
        <Textarea id="message" name="message" className="h-[180px]" required />
        <ValidationError field="message" errors={state.errors} />
      </div>

      <div aria-live="polite">
        {state.succeeded && (
          <p className="p-4 bg-green-600/20 border border-green-600 rounded text-green-300 leading-snug">
            {text.success}
          </p>
        )}
        {state.errors && (
          <p className="p-4 bg-red-600/20 border border-red-500 rounded text-red-200 leading-snug">
            {text.error}
          </p>
        )}
      </div>

      <Button
        type="submit"
        size="md"
        className="self-start"
        disabled={state.submitting}
      >
        {state.submitting ? text.sending : text.send}
      </Button>
    </form>
  );
}
