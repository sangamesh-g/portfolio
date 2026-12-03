import { ProjectReels } from "../components/ProjectReels";
import {Landing} from "../components/Landing";
import WorkExperience from "../components/WorkExperience";
import SkillsShowcase from "../components/SkillsShowcase";
import Certificates from "../components/Certificates";
import ContactBlock from "../components/ContactBlock";
import {profiles} from "../lib/content";
import Projects from "../components/Projects";

const expertise = [
  ["Building Real-World Applications","Turning ideas into useful applications that solve practical problems."],
  ["Understanding How Software Works","Exploring what happens behind the scenes when applications communicate, process data, and handle user requests."],
  ["Exploring AI in Software","Experimenting with LLMs, AI agents, RAG, and ways to make applications more intelligent."],
  ["Learning Through Projects","Applying concepts through hands-on projects, experimenting with different approaches, and learning from mistakes."],
  ["Exploring New Technologies","Keeping up with emerging technologies, developer tools, cloud platforms, and the changing software industry."],
];
export default function Home(){return <><Landing><ProjectReels/></Landing><section id="expertise" className="expertise"><h2>Expertise</h2>{expertise.map(([name,body],i)=><article key={name}><b>0{i+1}</b><div><h3>{name}</h3><p>{body}</p></div></article>)}</section>
<Projects />
<div className="chapters"><WorkExperience/><SkillsShowcase/>
<section className="section practice" id="leetcode" aria-labelledby="leetcode-heading"><div><h2 id="leetcode-heading">LeetCode</h2><p>Algorithm practice and problem solving.</p><a href={profiles.leetcode} className="ghost">View live profile ↗</a></div><figure><a href={profiles.leetcode}><img src="/media/leetcode.jpg" alt="Saved snapshot of Sangamesh’s LeetCode profile" loading="lazy"/></a><figcaption>Practice snapshot · Open the profile for current stats.</figcaption></figure></section>
<Certificates/><ContactBlock/></div></>}


