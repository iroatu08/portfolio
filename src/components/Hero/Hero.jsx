import React from "react";

import {
  Section,
  SectionText,
  SectionTitle,
  SectionSpan,
} from "../../styles/GlobalComponents";
import Button from "../../styles/GlobalComponents/Button.jsx";
import { LeftSection } from "./HeroStyles";

const Hero = () => (
  <Section row nopadding>
    <LeftSection>
      <SectionTitle main center>
        Hi, I'm <br />
        Aishat Oladejo <SectionSpan>💼</SectionSpan>
      </SectionTitle>

      <SectionText>
        Frontend Web Engineer with 5+ years of experience building scalable, high-performance web and mobile applications used by thousands of users. Specialized in React, TypeScript, Next.js, and modern frontend architecture, with a strong focus on performance, accessibility, and clean UI engineering.
      </SectionText>

      <Button onClick={() => (window.location = "mailto:liyahaishat@yahoo.com")}>
        Get In Touch{" "} 😎
      </Button>
    </LeftSection>
  </Section>
);

export default Hero;
