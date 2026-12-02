/* PlacePrep – sample data.
   ALL content below is ILLUSTRATIVE, written for this demo. None of it is real, official or verified.
   Trust labels used: "community" (Community Submitted) and "review" (Needs Review).
   "verified" exists in the system, but no sample item uses it. It is reserved for admin-reviewed items. */
const SAMPLE_SRC = "Illustrative sample written for this demo";
const SAMPLE_DATE = "Dec 2026 (demo)";

const COMPANIES = [
  {id:"google",name:"Google",init:"G",color:"#2563EB",type:"Product",roles:["Software Engineer (SWE)","STEP Intern"],eligibility:"Sample: strong CS fundamentals; CGPA cut-off varies. Check official careers page.",process:["Online application","Phone/online coding screen","Virtual onsite loops"],skills:["DSA","Problem solving","System basics","Python/Java/C++"],rounds:["Coding screen","2-3 coding rounds","Behavioural round"],tips:["Practise medium-hard DSA daily","Explain your thinking aloud","Learn Big-O trade-offs"],label:"review"},
  {id:"microsoft",name:"Microsoft",init:"M",color:"#0E8F7E",type:"Product",roles:["Software Engineer","Intern SDE"],eligibility:"Sample: B.Tech CSE/IT; minimum CGPA set by company each year.",process:["Online assessment","Technical interviews","Hiring manager round"],skills:["DSA","OOP","Databases","Design basics"],rounds:["OA (coding)","Technical 1","Technical 2","Managerial/HR"],tips:["Revise trees, graphs, DP","Know OOP principles","Prepare project deep-dives"],label:"review"},
  {id:"amazon",name:"Amazon",init:"A",color:"#C2410C",type:"Product",roles:["SDE-1","SDE Intern"],eligibility:"Sample: CS-related degree; eligibility changes per drive.",process:["Online assessment","Technical interviews","Bar-raiser round"],skills:["DSA","Leadership principles","OOP","Problem solving"],rounds:["OA","Technical 1","Technical 2","Bar-raiser"],tips:["Prepare STAR-format stories","Practise array/string/graph problems","Clarify requirements before coding"],label:"community"},
  {id:"infosys",name:"Infosys",init:"I",color:"#1D4ED8",type:"Services",roles:["Systems Engineer","Specialist Programmer"],eligibility:"Sample: 60% or above through academics is common; confirm on official notice.",process:["Online test","Technical interview","HR interview"],skills:["Aptitude","Basic programming","DBMS","Communication"],rounds:["Aptitude + reasoning","Coding test","Technical","HR"],tips:["Work on quant speed","Revise SQL basics","Be clear about your projects"],label:"community"},
  {id:"tcs",name:"TCS",init:"T",color:"#7C3AED",type:"Services",roles:["Ninja","Digital"],eligibility:"Sample: minimum academic percentage and backlog rules apply; verify on official site.",process:["National Qualifier Test style assessment","Technical interview","Managerial + HR"],skills:["Aptitude","Verbal ability","Programming basics"],rounds:["Aptitude/verbal","Coding","Technical","HR"],tips:["Practise verbal and numerical sections","Revise C/Java basics","Keep resume honest"],label:"community"},
  {id:"wipro",name:"Wipro",init:"W",color:"#0B7285",type:"Services",roles:["Project Engineer","Turbo"],eligibility:"Sample: degree with minimum percentage; details vary per drive.",process:["Online assessment","Technical + HR interview"],skills:["Aptitude","Coding basics","Communication"],rounds:["Aptitude","Written communication","Technical/HR"],tips:["Practise essay/email writing","Revise basic programs","Be ready for situational questions"],label:"review"},
  {id:"accenture",name:"Accenture",init:"Ac",color:"#9333EA",type:"Services",roles:["Associate Software Engineer","Advanced ASE"],eligibility:"Sample: graduates from eligible streams; confirm with placement cell.",process:["Cognitive + technical assessment","Communication assessment","Interview"],skills:["Cognitive ability","Pseudo-code","Cloud basics","English"],rounds:["Cognitive/technical MCQ","Coding","Communication","Interview"],tips:["Revise pseudo-code questions","Speak clearly and slowly","Know basics of cloud"],label:"review"}
];

const EXPERIENCES = [
  {id:"e1",company:"Amazon",role:"SDE Intern",difficulty:"Hard",rounds:["Online assessment (2 coding problems)","Technical round 1","Technical round 2 + behavioural"],questions:["Find the longest substring without repeating characters","Design an LRU cache","Tell me about a time you handled a tight deadline"],story:"The OA was time-pressured. In interviews they cared a lot about how I explained trade-offs, not just the final code.",tips:["Practise sliding window and hash map problems","Prepare 4-5 STAR stories"],author:"Sample 4th-year student",date:"Nov 2026 (demo)",helpful:24,label:"community"},
  {id:"e2",company:"Infosys",role:"Systems Engineer",difficulty:"Easy",rounds:["Online aptitude + reasoning","Coding test","HR interview"],questions:["Reverse a string without library functions","What is normalization in DBMS?","Why do you want to join us?"],story:"Aptitude speed mattered most. The HR round was friendly and focused on communication and willingness to relocate.",tips:["Time yourself on quant questions","Revise SQL joins"],author:"Sample 4th-year student",date:"Oct 2026 (demo)",helpful:41,label:"community"},
  {id:"e3",company:"Microsoft",role:"Software Engineer",difficulty:"Hard",rounds:["Online coding assessment","Technical 1 (DSA)","Technical 2 (design + OOP)","Hiring manager"],questions:["Detect a cycle in a linked list","Explain polymorphism with a real example","Walk me through your best project"],story:"Interviewers gave hints when I got stuck, so asking clarifying questions helped a lot.",tips:["Think aloud","Revise linked lists, trees and OOP"],author:"Sample alumnus",date:"Sep 2026 (demo)",helpful:18,label:"review"},
  {id:"e4",company:"TCS",role:"Ninja",difficulty:"Medium",rounds:["Aptitude + verbal test","Coding test","Technical + HR"],questions:["Difference between stack and queue","Write a program to check palindrome","Are you comfortable with shift work?"],story:"The coding section was basic but timed. Technical interview stayed on my resume projects.",tips:["Know every line on your resume","Practise basic coding patterns"],author:"Sample 3rd-year student",date:"Oct 2026 (demo)",helpful:33,label:"community"},
  {id:"e5",company:"Accenture",role:"Associate Software Engineer",difficulty:"Medium",rounds:["Cognitive + technical MCQs","Pseudo-code and coding","Communication assessment","HR"],questions:["Predict the output of a pseudo-code snippet","What is cloud computing?","Describe yourself in 1 minute"],story:"Communication assessment was recorded. Speaking calmly and clearly mattered more than speed.",tips:["Record yourself while practising","Review pseudo-code basics"],author:"Sample 4th-year student",date:"Nov 2026 (demo)",helpful:12,label:"review"},
  {id:"e6",company:"Google",role:"STEP Intern",difficulty:"Hard",rounds:["Online application","Two virtual coding interviews"],questions:["Given a grid, count the islands","Merge overlapping intervals"],story:"Both rounds were pure problem solving. Clean code and testing edge cases made a big difference.",tips:["Practise graph traversal","Always test with edge cases"],author:"Sample 3rd-year student",date:"Aug 2026 (demo)",helpful:29,label:"review"}
];

const REVIEWS = [
  {name:"Riya (sample)",meta:"3rd-year B.Tech CSE",stars:5,text:"I finally know what each company actually asks. The roadmap saved me from random YouTube hopping.",label:"review"},
  {name:"Karan (sample)",meta:"4th-year B.Tech IT",stars:4,text:"Trust labels are a great idea. I know which stories are still unconfirmed.",label:"review"},
  {name:"Simran (sample)",meta:"2nd-year B.Tech CSE",stars:5,text:"Great for first and second years. I started preparing early without any panic.",label:"review"}
];

const ROADMAPS = [
  {id:"apt",icon:"🧮",title:"Aptitude",topics:["Percentages, ratios, profit & loss","Time, speed and work","Permutations & probability","Logical reasoning puzzles","Verbal ability & reading"]},
  {id:"dsa",icon:"🧩",title:"Data Structures & Algorithms",topics:["Arrays and strings","Linked lists, stacks, queues","Trees and graphs","Sorting and searching","Recursion and dynamic programming"]},
  {id:"prog",icon:"💻",title:"Programming Fundamentals",topics:["Pick one language (C++/Java/Python)","OOP concepts","Exception handling","Memory and pointers/references","Build 2 small projects"]},
  {id:"dbms",icon:"🗄️",title:"Database Management Systems",topics:["ER model and keys","Normalization","SQL queries and joins","Transactions and ACID","Indexing basics"]},
  {id:"os",icon:"⚙️",title:"Operating Systems",topics:["Processes and threads","CPU scheduling","Deadlocks","Memory management","File systems basics"]},
  {id:"cn",icon:"🌐",title:"Computer Networks",topics:["OSI and TCP/IP models","IP addressing and subnetting","TCP vs UDP","HTTP/HTTPS and DNS","Routing basics"]},
  {id:"comm",icon:"🗣️",title:"Communication Skills",topics:["Self-introduction in 60 seconds","Group discussion basics","Email and written communication","Active listening","Mock interview with a friend"]},
  {id:"hr",icon:"🤝",title:"HR Interview Preparation",topics:["Tell me about yourself","Strengths and weaknesses","STAR stories","Why this company?","Questions to ask the interviewer"]}
];

const QUESTIONS = [
  {cat:"Technical",q:"What is the difference between a process and a thread?",a:"A process has its own memory space; threads share the memory of their process and are lighter to create.",diff:"Easy"},
  {cat:"Technical",q:"Explain ACID properties in DBMS.",a:"Atomicity, Consistency, Isolation, Durability: guarantees that make transactions reliable.",diff:"Medium"},
  {cat:"Technical",q:"What is the difference between TCP and UDP?",a:"TCP is connection-oriented and reliable; UDP is connectionless, faster, with no delivery guarantee.",diff:"Easy"},
  {cat:"Technical",q:"What is a deadlock and what are its necessary conditions?",a:"Processes wait forever for each other's resources. Conditions: mutual exclusion, hold and wait, no pre-emption, circular wait.",diff:"Medium"},
  {cat:"Technical",q:"Explain polymorphism with an example.",a:"One interface, many forms: method overloading (compile time) and overriding (run time).",diff:"Easy"},
  {cat:"Coding",q:"Reverse a linked list.",a:"Iterate with prev, curr, next pointers, flipping each link. Time O(n), space O(1).",diff:"Easy"},
  {cat:"Coding",q:"Find two numbers in an array that add up to a target.",a:"Use a hash map storing seen values. Check target - x for each x. Time O(n).",diff:"Easy"},
  {cat:"Coding",q:"Longest substring without repeating characters.",a:"Sliding window with a set or map of last-seen indices. Time O(n).",diff:"Medium"},
  {cat:"Coding",q:"Count the number of islands in a grid.",a:"DFS/BFS from every unvisited land cell and mark visited cells. Time O(rows x cols).",diff:"Medium"},
  {cat:"Coding",q:"Design an LRU cache.",a:"Hash map plus doubly linked list gives O(1) get and put.",diff:"Hard"},
  {cat:"Aptitude",q:"A train 150 m long passes a pole in 15 s. What is its speed in km/h?",a:"Speed = 150/15 = 10 m/s = 36 km/h.",diff:"Easy"},
  {cat:"Aptitude",q:"If the price rises 20% then falls 20%, what is the net change?",a:"1.2 x 0.8 = 0.96, so a 4% decrease.",diff:"Easy"},
  {cat:"Aptitude",q:"A can do a job in 10 days, B in 15 days. Together?",a:"1/10 + 1/15 = 1/6, so 6 days.",diff:"Medium"},
  {cat:"HR",q:"Tell me about yourself.",a:"Structure: present (studies, skills), past (projects), future (goals). Keep it near 60 seconds.",diff:"Easy"},
  {cat:"HR",q:"Describe a time you failed and what you learned.",a:"Use STAR: situation, task, action, result. Focus on the lesson and what changed.",diff:"Medium"},
  {cat:"HR",q:"Why should we hire you?",a:"Link 2-3 skills with the role's needs, backed by one concrete example.",diff:"Medium"},
  {cat:"Company",company:"Amazon",q:"Tell me about a time you showed ownership.",a:"Pick a story where you acted beyond your task and measured the outcome.",diff:"Medium"},
  {cat:"Company",company:"Infosys",q:"What is normalization and why is it needed?",a:"Organising tables to reduce redundancy and anomalies, through normal forms 1NF to BCNF.",diff:"Medium"},
  {cat:"Company",company:"TCS",q:"Difference between stack and queue?",a:"Stack is LIFO; queue is FIFO.",diff:"Easy"},
  {cat:"Company",company:"Accenture",q:"What is cloud computing?",a:"On-demand delivery of computing resources over the internet, with pay-as-you-go pricing.",diff:"Easy"}
].map(x=>({...x,label:"review"}));
