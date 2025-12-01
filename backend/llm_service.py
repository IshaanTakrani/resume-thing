from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import ChatPromptTemplate
import os
from dotenv import load_dotenv


def generate_resume(resume_info, job_description, instructions):
    load_dotenv()

    llm = ChatGoogleGenerativeAI(model="gemini-2.5-flash")

    res_prompt = ChatPromptTemplate.from_template(
        r"""
        You will be given three things:
        1. A bank that stores user resume information: {resume_info}
        2. A job description: {job_description}
        3. Special instructions: {instructions}

        Definitions for reference:
        Point: a single jot point that describes a project/experience

        You must make a resume, out of the given information. It is important that you do not, under any circumstances, change what is written on any of the points/experiences.
        Make me look like the best possible candidate, focus on a mix of showcasing both my technical skills and soft skills. This means balancing points that focus on programming prowess and teamwork effectiveness
        You must only *select* the best ones, and not reword, rephrase, or rearrange any of them
        
        Given the information from the resume, You must:
        - Select the most relevant points from each experience. Include all experiences, 2 points minimum, 3 points maximum. It is important that all experiences from the resume provided to you should be present on the document
        - Select the best project(s). One project minimum, two projects maximum. For each project select 2 points minimum, 3 points maximum. If the job is focused on a specific aspect of technology (embedded systems, AI implementation) then try to add two relevant projects and reduce the points on the experiences section.
        - Select the best skills from the "Skills" section. there will be categories, select the skills (5 minimum, 8 maximum) from each category. If possible, reorder the ones that are already there, and do not remove any skills from any of the sections
        - Try to aim for 13-14 points overall, or around 400 words
        - Ensure reverse-chronological order. The newest experiences should be first, and the oldest last. Do also ensure that roles that have been completed already should be first, taking priority

        You must return the resume sections in LaTeX format, as shown below. the percent symbol, (\%) signifies a comment, and open-close carets (<>) signify a directive of where to substitute the info you have from the job. Remember to use a backslash before the money sign character to escape the formatting.
        Also, surround any numbers and netrics in bold, by using \textbf{{<number/metric>}}
    
        Return each experience in the following LaTeX format:
        \section{{Experience}}
        \resumeSubHeadingListStart  % there should only be one of these, at the very top
            \resumeSubheading
                {{<position title>}}{{September 2025 -- November 2025}}   % replace with actual month year
                {{<position company>}}{{<position location>}}
                \resumeItemListStart
                \resumeItem{{<jot point>}}    % can have many of these resumeitems             
            \resumeItemListEnd
        \resumeSubHeadingListEnd    % there should only be one of these, at the very bottom

        Return each project in the following LaTeX format:
        \section{{Projects}}
        \resumeSubHeadingListStart  % there should only be one of these, at the very top
            \resumeProjectHeading
                {{\textbf{{\textit{{<project name>}}}} $|$ \emph{{<skills demonstrated, comma-separated>}}}}{{August 2025 -- August 2025}}  % replace with actual month year
                \resumeItemListStart
                    \resumeItem{{<jot point>}}    % can have many of these resumeitems                 
                \resumeItemListEnd
        \resumeSubHeadingListEnd    % there should only be one of these, at the very bottom

        Return the skills in the following LaTeX format:
        
        \section{{Technical Skills}}
        \begin{{itemize}}[leftmargin=0.15in, label={{}}]
            \small{{\item{{
                \textbf{{Languages}}{{: <replace here, comma separated>}} \\
                \textbf{{Frameworks/Libraries}}{{: <replace here, comma separated>}} \\
                \textbf{{Developer Tools}}{{: <replace here, comma separated>}} \\
                \textbf{{Additional Skills}}{{: <replace here, comma separated>}}
            }}}}
        \end{{itemize}}

        Other instructions:
        your output should not be inside a code block. Return only the raw latex code.
        Do not include any resume sections other than \Experience, \Projects, and \Technical Skills
        Do not include \end{{document}} at the end of the document
        """
    )

    res_chain = res_prompt | llm

    return res_chain.invoke(
        {
            "resume_info": resume_info,
            "job_description": job_description,
            "instructions": instructions,
        }
    ).content


def generate_cover_letter():
    load_dotenv()

    llm = ChatGoogleGenerativeAI(model="gemini-2.5-flash")

    cov_prompt = ChatPromptTemplate.from_template(
        """
        Say hi to {name}!
        """
    )

    cov_chain = cov_prompt | llm

    # res_chain.invoke(
    #     {
    #         "resume_bank": "",
    #         "job_description": "",
    #         "instructions": "",
    #     }
    # ).content
