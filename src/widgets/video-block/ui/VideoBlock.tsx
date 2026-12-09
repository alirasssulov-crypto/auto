import { Section } from "@/shared/ui/Section";
import { YouTube } from "@/shared/ui/YouTube";
import { YOUTUBE_ID } from "@/shared/config/media";

export const VideoBlock = ({ title = "Видео о нашем автосалоне", id = YOUTUBE_ID }: { title?: string; id?: string }) => (
  <Section title={title}>
    <div className="mx-auto max-w-3xl"><YouTube id={id} title={title} /></div>
  </Section>
);
