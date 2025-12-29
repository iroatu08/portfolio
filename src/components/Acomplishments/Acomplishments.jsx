import React from 'react';

import { Section, SectionTitle } from '../../styles/GlobalComponents';
import { Box, Boxes, BoxNum, BoxText, BoxPara, BoxLink } from './AcomplishmentsStyles';

const data = [
  { 
    year: 2021, 
    text: 'Georgia Institute of Technology', 
    desc: 'Bachelor of Science in Computer Science',
    link: '',
    linkText: ''
  },
];


const Acomplishments = () => (
 <Section>
  <SectionTitle>Education</SectionTitle>
  <Boxes>
    {data.map((card, index) => (
      <Box key={index}>
        <BoxNum>{card.year}</BoxNum>
        <BoxText>{card.text}</BoxText>
        <BoxPara>{card.desc}</BoxPara>
        {card.link && <BoxLink href={card.link}>{card.linkText}</BoxLink>}
      </Box>
    ))}
  </Boxes>
 </Section>
);

export default Acomplishments;
