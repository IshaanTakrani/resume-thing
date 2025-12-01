from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from llm_service import generate_resume

app = FastAPI()

origins = [
    "http://localhost:3000",  # Frontend Next.js application
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def root():
    return {"message": "Hello World"}


class userJobInfo(BaseModel):
    resume_info: str
    cover_letter_sections: str
    job_description: str
    instructions: str


@app.post("/process")
async def process_job_info(info: userJobInfo):

    generated_resume = generate_resume(
        info.resume_info, info.job_description, info.instructions
    )

    return {
        "generated_resume": generated_resume,
        "generated_cover_letter": "placeholder",
    }
