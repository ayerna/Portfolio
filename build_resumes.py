"""Build Gladwin's role-tailored 1-page resumes for the portfolio site.
Output: resumes/*.pdf plus resume.pdf (Software Engineering default).
Content rules: evidence only, no em dash, CGPA only in Education,
KYC omitted (not completed), Flutter/Dart/Java/Spring not claimed,
DSA not presented as a strength.
"""
import os
import shutil
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_CENTER, TA_JUSTIFY
from reportlab.platypus import BaseDocTemplate, Frame, PageTemplate, Paragraph, Spacer, HRFlowable, Table, TableStyle
from reportlab.lib import colors

BASE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(BASE, "resumes")
os.makedirs(OUT, exist_ok=True)
W, H = A4
M = 14 * mm
NAVY = colors.HexColor("#0B3D5C")

name = ParagraphStyle("name", fontName="Helvetica-Bold", fontSize=17, leading=20, alignment=TA_CENTER)
role_line = ParagraphStyle("role", fontName="Helvetica-Bold", fontSize=10, leading=13, alignment=TA_CENTER, textColor=NAVY)
contact = ParagraphStyle("contact", fontName="Helvetica", fontSize=8.6, leading=11, alignment=TA_CENTER)
head = ParagraphStyle("head", fontName="Helvetica-Bold", fontSize=10.2, leading=13, spaceBefore=8, spaceAfter=3, textColor=NAVY)
body = ParagraphStyle("body", fontName="Helvetica", fontSize=9.2, leading=12.4, alignment=TA_JUSTIFY)
bullet = ParagraphStyle("bullet", parent=body, leftIndent=10, bulletIndent=2, spaceAfter=1.5)
proj = ParagraphStyle("proj", fontName="Helvetica-Bold", fontSize=9.4, leading=12, spaceBefore=5)
stack = ParagraphStyle("stack", fontName="Helvetica-Oblique", fontSize=8.6, leading=11, textColor=colors.HexColor("#333333"))
row = ParagraphStyle("row", parent=body, alignment=0)
rowr = ParagraphStyle("rowr", parent=body, alignment=2)

RENAULT = ("Hybrid LLM Framework for Vehicle Diagnostics, RNTBCI",
    "Renault Nissan Technology and Business Centre India, industrial proof of concept | Python, Pandas, Ollama, Llama 3",
    ["Built a diagnostics proof of concept on real EV battery sensor data: 30,600 records at 1 Hz, grouped into 30-second windows with 9 extracted features per window.",
     "Put deterministic rules first: fixed thresholds on current, temperature and voltage decide the fault condition, and a local Llama 3 model only explains the rule outcome, so the model cannot invent a diagnosis.",
     "Checked the rule engine against 9 hand-built test cases covering normal and abnormal conditions; all 9 produced the expected condition. Co-authored an IEEE-format manuscript on the approach."])

TRIAGE = ("Incident Triage Agent with Human Approval",
    "Python, FastAPI, PostgreSQL, JWT, Groq function calling, LangGraph, React, TypeScript, pytest, Playwright, Docker",
    ["Built an agent that triages 15 synthetic incidents: the model searches past incidents through function calling and proposes a severity and action for each case.",
     "Guarded every proposal with deterministic severity rules and required human approval before any decision is stored, saved as one atomic database transaction that rolls back cleanly on failure.",
     "Verified behaviour with 38 of 38 pytest tests passing, including a live model test, plus a Playwright end-to-end flow for the interface."])

SKILLBRIDGE = ("SkillBridge, Peer-to-Peer Skill Exchange Platform",
    "Next.js, React, TypeScript, Firebase Auth and Firestore, SendGrid OTP, Vercel",
    ["Built and deployed a full-stack platform where students offer, request and exchange skills, with OTP email verification and an admin dashboard for activity, users and analytics.",
     "Owned features end to end under Scrum with the professor as stakeholder, simplifying user stories on his feedback across sprints; verified with 70 Vitest cases passing at 92.11% statement coverage."])

WOODCORP = ("WoodCorp Order-to-Cash Process Mining, Celonis",
    "Celonis process mining case study | PQL, business process analytics, data analysis",
    ["Analysed 19,953 orders end to end and found on-time delivery at 64% against an 80% target; modelled saving at target was EUR 5.17M, presented as a modelled estimate, not a guarantee.",
     "Traced where orders waited between process steps, including a 33-day pre-production wait, and documented findings with the numbers behind each claim."])

DEVOPS = ("Multi-Tenant DevOps Pipeline",
    "AWS, Docker, Kubernetes, Terraform, Jenkins, Amazon ECR, Ansible, Traefik, Prometheus, Grafana",
    ["Built a cloud CI/CD project: Jenkins builds container images and pushes them to ECR, Terraform provisions infrastructure, Kubernetes runs the workloads, Ansible handles deployment configuration and Traefik routes traffic.",
     "Added monitoring and observability with Prometheus metrics and Grafana dashboards for service health, latency and errors."])

DIABETES = ("Diabetes Risk Predictor",
    "Python, scikit-learn, SHAP, Streamlit",
    ["Built and deployed a Streamlit app that predicts diabetes risk from health indicators with logistic regression.",
     "Explained every prediction with SHAP visualisations so the factors behind a risk score are visible, not a black box."])

CERTS_ALL = ("AWS Certified Developer, Associate | AWS Certified AI Practitioner | AWS Certified Cloud Practitioner | "
             "SAP Certified: SAP Generative AI Developer | SAP Certified Back-End Developer, ABAP Cloud")
CERTS_AWS = ("AWS Certified Developer, Associate | AWS Certified AI Practitioner | AWS Certified Cloud Practitioner | "
             "SAP Certified: SAP Generative AI Developer")
CERTS_DATA = ("Celonis Process Intelligence Rising Star, Business | AWS Certified AI Practitioner | "
              "AWS Certified Cloud Practitioner | SAP Certified: SAP Generative AI Developer")
CERTS_SAP = ("SAP Certified Back-End Developer, ABAP Cloud | SAP Certified: SAP Generative AI Developer | "
             "Celonis Process Intelligence Rising Star, Business | AWS Certified Cloud Practitioner")

ACHIEVE = ["Rank 1, AWS Jam Journey on Cloud Security, SRMIST School of Computing (Oct 2026).",
           "National Semi-Finalist, Flipkart GRiD 8.0, Prompt the Future track.",
           "CINTEL Student Association event team: helped organise hackathons and technical events for over 200 students."]
ACHIEVE_SAP = ["98/100, Introduction to ERP using GBI 3.30 on SAP S/4HANA (university elective, coursework exposure).",
               "Rank 1, AWS Jam Journey on Cloud Security, SRMIST School of Computing (Oct 2026).",
               "National Semi-Finalist, Flipkart GRiD 8.0, Prompt the Future track."]


def build(fname, role, summary, skills, projects, certs=CERTS_ALL, achieve=ACHIEVE):
    out = os.path.join(OUT, fname)
    doc = BaseDocTemplate(out, pagesize=A4, leftMargin=M, rightMargin=M, topMargin=11 * mm, bottomMargin=10 * mm,
                          title=f"Gladwin Benjamin - {role} Resume", author="Gladwin Benjamin")
    frame = Frame(M, 10 * mm, W - 2 * M, H - 21 * mm, leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0)
    doc.addPageTemplates([PageTemplate(id="main", frames=[frame])])
    s = [Paragraph("GLADWIN BENJAMIN", name),
         Paragraph(role, role_line),
         Paragraph("gladwinindia@gmail.com | 7814861743 | linkedin.com/in/gladwinbenjamin | github.com/ayerna | portfoliogladwin.vercel.app", contact),
         Spacer(1, 4), HRFlowable(width="100%", thickness=0.8, color=NAVY),
         Paragraph("SUMMARY", head), Paragraph(summary, body),
         Paragraph("EDUCATION", head)]
    t = Table([[Paragraph("<b>SRM Institute of Science and Technology (SRMIST), Kattankulathur</b>", row), Paragraph("2023 - 2027", rowr)],
               [Paragraph("B.Tech, Computer Science and Engineering, Software Engineering", row), Paragraph("CGPA: 9.27/10", rowr)]],
              colWidths=[(W - 2 * M) * 0.78, (W - 2 * M) * 0.22])
    t.setStyle(TableStyle([("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                           ("TOPPADDING", (0, 0), (-1, -1), 0.5), ("BOTTOMPADDING", (0, 0), (-1, -1), 0.5)]))
    s.append(t)
    s.append(Paragraph("SKILLS", head))
    for k, v in skills:
        s.append(Paragraph(f"<b>{k}:</b> {v}", body))
    s.append(Paragraph("PROJECTS", head))
    for pname, pstack, bullets in projects:
        s.append(Paragraph(pname, proj))
        s.append(Paragraph(pstack, stack))
        for b in bullets:
            s.append(Paragraph(b, bullet, bulletText="\u2022"))
    s.append(Paragraph("CERTIFICATIONS", head))
    s.append(Paragraph(certs, body))
    s.append(Paragraph("ACHIEVEMENTS AND ACTIVITIES", head))
    for b in achieve:
        s.append(Paragraph(b, bullet, bulletText="\u2022"))
    doc.build(s)
    print("built", out)


build("Gladwin_Benjamin_Software_Engineering.pdf", "Software Engineering",
    "Final-year B.Tech Computer Science and Engineering student (Software Engineering, SRMIST) who builds backend services and full-stack products in Python and TypeScript, with authentication, databases and tested, debuggable code. Built an industrial diagnostics proof of concept for Renault (RNTBCI), an AI agent backend with atomic transactions and rollback, and a deployed student platform iterated with a stakeholder under Scrum. Every system verified against written test cases before it is called done.",
    [("Languages", "C++, Python, JavaScript, TypeScript, SQL, Bash"),
     ("Backend and data", "FastAPI, REST APIs, PostgreSQL, MySQL, Firebase Auth and Firestore, JWT authentication, Pandas"),
     ("Frontend", "React, Next.js, responsive UI, dashboards"),
     ("Delivery and testing", "Docker, CI/CD, AWS, Git and GitHub, pytest, Vitest, Playwright, Postman")],
    [TRIAGE, SKILLBRIDGE, RENAULT])

build("Gladwin_Benjamin_AI_ML_Engineering.pdf", "AI / ML Engineering",
    "Final-year B.Tech Computer Science and Engineering student (Software Engineering, SRMIST) who builds AI features with guardrails: deterministic rules decide, models explain, humans approve. Built an LLM agent with real function calling and human approval, an industrial vehicle-diagnostics proof of concept on EV battery sensor data for Renault (RNTBCI), and an explainable ML app using SHAP. Co-author of an IEEE-format manuscript on hybrid LLM diagnostics.",
    [("AI and ML", "LLM integration, function calling, LangGraph, Ollama, Groq API, prompt engineering, model evaluation, scikit-learn, SHAP"),
     ("Languages and data", "Python, C++, SQL, Pandas, PostgreSQL, data cleaning, feature extraction"),
     ("Engineering", "FastAPI, React, TypeScript, Docker, AWS, Git and GitHub"),
     ("Testing", "pytest, Vitest, Playwright, rule-engine test cases, live model tests")],
    [TRIAGE, RENAULT, DIABETES])

build("Gladwin_Benjamin_Full_Stack_Development.pdf", "Full-Stack Development",
    "Final-year B.Tech Computer Science and Engineering student (Software Engineering, SRMIST) who designs, builds and ships full-stack products end to end: React and Next.js interfaces, Python FastAPI services, SQL and Firebase data layers, OTP verification, admin dashboards, Docker and CI/CD. Deployed a student skill-exchange platform iterated with a stakeholder under Scrum, and an AI agent product with a React interface and human approval flow.",
    [("Frontend", "React, Next.js, TypeScript, JavaScript, responsive UI, dashboards, Three.js"),
     ("Backend and data", "Python, FastAPI, REST APIs, PostgreSQL, SQL, Firebase Auth and Firestore, SendGrid OTP, JWT authentication"),
     ("Cloud and delivery", "AWS, Docker, CI/CD, Git and GitHub, Vercel"),
     ("Testing and AI", "Vitest, Playwright, pytest, LLM integration, function calling")],
    [SKILLBRIDGE, TRIAGE, RENAULT])

build("Gladwin_Benjamin_Cloud_DevOps.pdf", "Cloud and DevOps Engineering",
    "Final-year B.Tech Computer Science and Engineering student (Software Engineering, SRMIST) with three AWS certifications and Rank 1 in the AWS Jam Journey on Cloud Security. Built a multi-tenant CI/CD pipeline on AWS with Docker, Kubernetes, Terraform, Jenkins, ECR, Ansible, Traefik, Prometheus and Grafana, and containerised application backends with tested deployment flows. Comfortable with Linux, shell scripting and checking system behaviour against expected results.",
    [("Cloud", "AWS (Developer Associate, AI Practitioner, Cloud Practitioner), Amazon ECR, cloud security fundamentals"),
     ("DevOps", "Docker, Kubernetes, Terraform, Jenkins, CI/CD, Ansible, Traefik, Prometheus, Grafana, Git and GitHub, Linux, Bash"),
     ("Backend", "Python, FastAPI, REST APIs, PostgreSQL, SQL, JWT authentication"),
     ("Testing", "pytest, Vitest, Playwright, end-to-end verification")],
    [DEVOPS, TRIAGE, SKILLBRIDGE], certs=CERTS_AWS)

build("Gladwin_Benjamin_Data_Analytics.pdf", "Data Analytics and Process Mining",
    "Final-year B.Tech Computer Science and Engineering student (Software Engineering, SRMIST) with hands-on data work at scale: cleaning and resampling 30,600 sensor records into analysis-ready windows for an industrial proof of concept, and analysing 19,953 orders end to end in a Celonis process-mining case study with a quantified business case. Strong Python and SQL foundation, documented findings, and numbers checked against the data before they are presented.",
    [("Programming and data", "Python, SQL, Pandas, PostgreSQL, MySQL, data cleaning, feature extraction, data quality checks"),
     ("Analytics", "Celonis process mining, PQL, order-to-cash analysis, dashboard reporting, SHAP model explanations"),
     ("Engineering practice", "Git and GitHub, Agile and Scrum, pytest, Vitest, technical documentation"),
     ("Cloud and tools", "AWS, Docker, FastAPI, React, Next.js, Firebase")],
    [WOODCORP, RENAULT, DIABETES], certs=CERTS_DATA)

build("Gladwin_Benjamin_SAP_Enterprise.pdf", "SAP and Enterprise Systems",
    "Final-year B.Tech Computer Science and Engineering student (Software Engineering, SRMIST) certified as an SAP Back-End Developer in ABAP Cloud and an SAP Generative AI Developer, with 98/100 in the SAP S/4HANA ERP university elective (coursework exposure). Process-mining work in Celonis on 19,953 orders with a quantified business case, plus full-stack product delivery under Scrum with a stakeholder. Brings software engineering depth to enterprise systems work.",
    [("SAP and enterprise", "ABAP Cloud, ABAP RESTful Application Programming Model basics, Clean Core principles, SAP Generative AI, SAP S/4HANA coursework (GBI 3.30)"),
     ("Process and data", "Celonis process mining, PQL, order-to-cash analysis, SQL, Python, Pandas"),
     ("Software engineering", "TypeScript, React, Next.js, FastAPI, PostgreSQL, Firebase, REST APIs"),
     ("Delivery", "Agile and Scrum, Git and GitHub, Docker, AWS, pytest, Vitest")],
    [WOODCORP, SKILLBRIDGE, RENAULT], certs=CERTS_SAP, achieve=ACHIEVE_SAP)

shutil.copyfile(os.path.join(OUT, "Gladwin_Benjamin_Software_Engineering.pdf"),
                os.path.join(BASE, "resume.pdf"))
print("default resume.pdf updated")
