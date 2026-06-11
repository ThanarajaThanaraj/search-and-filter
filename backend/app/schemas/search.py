from pydantic import BaseModel


class SearchResponse(BaseModel):
    id: int
    name: str
    type: str