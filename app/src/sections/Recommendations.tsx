import { Section } from '@/components/Section';

const recommendations = [
  {
    name: 'Tim Omorogieva',
    pull: 'His code was not only effective but cleanly written and well-documented.',
    role: 'Founder, Youngstival',
    date: 'April 2025',
    image: '/tim-omorogieva.png',
    linkedin: 'https://www.linkedin.com/in/tim-omorogieva-506aa9114/',
    paragraphs: [
      'Robel Yonas made outstanding contributions to our mobile app project by building a secure and robust booking system using Kotlin and Firebase Firestore. He skillfully implemented authentication mechanisms, database rules, and real-time availability logic—ensuring both security and a smooth user experience.',
      "Robel also developed a highly functional admin dashboard with dynamic visualizations that helped us monitor app activity with ease. His code was not only effective but cleanly written and well-documented. He's a highly driven and thoughtful developer, and I would enthusiastically recommend him for any project requiring backend expertise and end-to-end system integration.",
    ],
  },
  {
    name: 'Fredrick Onwuegbuzie',
    pull: 'He picks up new technologies quickly and writes clean, maintainable code.',
    role: 'Software development student, Kristianstad University',
    date: 'March 2025',
    image: '/fredrick-onwuegbuzie.png',
    linkedin: 'https://www.linkedin.com/in/fredrick-onwuegbuzie-84b14221a/',
    paragraphs: [
      "I'm reaching out to highly recommend Robel Yonas for a developer role. Robel is a dedicated and skilled developer with a strong passion for building efficient and scalable solutions. He's always eager to learn, adapt, and take on new challenges, making him a valuable asset to any team.",
      "Robel has a solid understanding of programming principles and problem-solving techniques. He picks up new technologies quickly and writes clean, maintainable code. He's also a great team player—easy to work with, proactive, and always open to feedback. Whether collaborating on projects or working independently, he consistently delivers quality results.",
      "Beyond his technical abilities, Robel brings a strong work ethic and a positive attitude. He's always pushing himself to improve and contribute meaningfully to the team. Any company looking for a talented and motivated developer would be lucky to have him.",
    ],
  },
  {
    name: 'David Okeke',
    pull: 'Robel has consistently demonstrated strong problem-solving abilities, technical expertise, and a passion for innovation.',
    role: 'Software developer',
    date: 'March 2025',
    image: '/david-okeke.png',
    linkedin: 'https://www.linkedin.com/in/david-okeke-tobe/',
    paragraphs: [
      'I am pleased to write this letter of recommendation for Robel Yonas Tesfaye Bekele. As a skilled and dedicated software developer, Robel has consistently demonstrated strong problem-solving abilities, technical expertise, and a passion for innovation.',
      'With a deep understanding of modern programming languages, frameworks, and best practices, Robel excels in building efficient and scalable software solutions. His ability to collaborate with teams, adapt to new technologies, and write clean, maintainable code makes him a valuable asset to any development project.',
      'Beyond his technical skills, Robel is highly reliable, detail-oriented, and always eager to learn and improve. His professionalism and commitment to excellence set him apart. I am confident that he will make a significant contribution to any organization he joins.',
      'I highly recommend Robel Yonas Tesfaye Bekele for any software development role.',
    ],
  },
];

export default function Recommendations() {
  return (
    <Section id="recommendations" title="Recommendations">
      <div className="quotes">
        {recommendations.map(({ name, role, date, image, linkedin, pull, paragraphs }) => (
          <figure key={name} className="quote">
            <blockquote>
              <p className="quote-lead">{pull}</p>
              <details>
                <summary>Read the full recommendation</summary>
                {paragraphs.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </details>
            </blockquote>
            <figcaption>
              <img src={image} alt="" loading="lazy" />
              <span>
                <a className="quote-name" href={linkedin} target="_blank" rel="noreferrer">
                  {name}
                </a>
                <br />
                <span className="quote-role">
                  {role}, {date}
                </span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
