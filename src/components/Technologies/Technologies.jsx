import React from "react";
import {
  DiFirebase,
  DiGit,
  DiJavascript, 
   DiResponsive,
  DiWordpress,
  DiZend,
} from "react-icons/di";
import {
  Section,
  SectionDivider,
  SectionText,
  SectionTitle,
} from "../../styles/GlobalComponents";
import {
  List,
  ListContainer,
  ListItem,
  ListParagraph,
  ListTitle,
} from "./TechnologiesStyles";

const Technologies = () => (
  <Section id="tech">
    <SectionDivider />
    <br />
    <SectionTitle>Technologies</SectionTitle>

    <SectionText>
      Specialized in React, TypeScript, Next.js, and modern frontend architecture, with a strong focus on performance, accessibility, and clean UI engineering. Experienced in building scalable, high-performance web and mobile applications used by thousands of users.
    </SectionText>
    <List>
      <ListItem>
        <DiJavascript size="3rem" />
        <ListContainer>
          <ListTitle>Front-End</ListTitle>
          <ListParagraph>
            Experience with <br />
            JavaScript (ES6+), TypeScript, React, Next.js, React Native, Expo, HTML5, CSS3, Tailwind CSS, Styled Components, CSS Modules
          </ListParagraph>
        </ListContainer>
      </ListItem>

      <ListItem>
        <DiFirebase size="3rem" />
        <ListContainer>
          <ListTitle>State Management & APIs</ListTitle>
          <ListParagraph>
            Experience with <br />
            Redux Toolkit, Zustand, React Query, REST APIs, WebSockets, Axios, Fetch, Firebase
          </ListParagraph>
        </ListContainer>
      </ListItem>

      <ListItem>
        <DiZend size="3rem" />
        <ListContainer>
          <ListTitle>Performance & Optimization</ListTitle>
          <ListParagraph>
            Experience with <br />
            Code splitting, Memoization, Lazy Loading, Lighthouse optimization, Bundle analysis
          </ListParagraph>
        </ListContainer>
      </ListItem>

      <ListItem>
        <DiWordpress size="3rem" />
        <ListContainer>
          <ListTitle>Testing & Quality</ListTitle>
          <ListParagraph>
            Experience with <br />
            Jest, React Testing Library, Accessibility (WCAG 2.1), Responsive design
          </ListParagraph>
        </ListContainer>
      </ListItem>

      <ListItem>
        <DiResponsive size="3rem" />
        <ListContainer>
          <ListTitle>DevOps & Deployment</ListTitle>
          <ListParagraph>
            Experience with <br />
            Git, GitHub, CI/CD, Vercel, Netlify, Agile/Scrum
          </ListParagraph>
        </ListContainer>
      </ListItem>

      <ListItem>
        <DiGit size="3rem" />
        <ListContainer>
          <ListTitle>Mobile Development</ListTitle>
          <ListParagraph>
            Experience with <br />
            React Native, Expo, Cross-platform development, Push notifications, Real-time features
          </ListParagraph>
        </ListContainer>
      </ListItem>
    </List>
  </Section>
);

export default Technologies;
