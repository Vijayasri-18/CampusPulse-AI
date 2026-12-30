import re

ASPECT_PATTERNS = (
    (
        "Teaching",
        re.compile(
            r"\b(?:teach(?:er|ers|ing)?|faculty|staff|mentor(?:s)?|"
            r"instructors?|professors?|lecturers?|lectures?|"
            r"explanations?|explain(?:s|ed|ing)?|assignments?|"
            r"examinations?|exams?|academic support|teaching methods?|"
            r"class(?:es)?|(?<!of )courses?|lessons?|tutor(?:s|ing)?)\b",
            re.IGNORECASE,
        ),
    ),
    (
        "Infrastructure",
        re.compile(
            r"\b(?:infrastructure|campus roads?|roads?|paths?|sidewalks?|"
            r"parking|wi[\s-]?fi|connectivity|network|internet|"
            r"electricity|electrical|plumbing|signage|elevators?|lifts?|"
            r"(?:campus|college|school|academic|main|new|old)\s+buildings?|"
            r"buildings?\s+(?:are|is|were|was|have|has|need|needs|"
            r"require|requires|look|looks|lack|lacks|with|near|on|around|in))\b",
            re.IGNORECASE,
        ),
    ),
    (
        "Events",
        re.compile(
            r"\b(?:events?|workshops?|symposiums?|symposia|hackathons?|"
            r"cultural programs?|competitions?|festivals?|seminars?|"
            r"fairs?|conferences?|orientations?|concerts?|activities?)\b",
            re.IGNORECASE,
        ),
    ),
    (
        "Facilities",
        re.compile(
            r"\b(?:facilit(?:y|ies)|classrooms?|laborator(?:y|ies)|labs?|"
            r"library(?: resources?)?|canteens?|cafeterias?|dining halls?|"
            r"food(?!\s+for\s+thought)|drinking water|bathrooms?|restrooms?|"
            r"washrooms?|lab equipment|equipment|seating|chairs?|desks?|"
            r"projectors?|auditoriums?|sports centers?|gyms?|shuttles?|"
            r"transport(?:ation)?|counseling centers?|health centers?)\b",
            re.IGNORECASE,
        ),
    ),
)
MAX_INSIGHT_LENGTH = 220


def identify_aspect(feedback):
    aspects = [
        name for name, pattern in ASPECT_PATTERNS if pattern.search(feedback)
    ]
    if not aspects:
        return "General"
    if len(aspects) == 1:
        return aspects[0]
    return " and ".join(aspects)


def create_insight(feedback, aspect):
    summary = " ".join(feedback.split())
    prefix = f"{aspect}: "
    available_length = MAX_INSIGHT_LENGTH - len(prefix)
    if len(summary) > available_length:
        summary = (
            summary[: available_length - 3].rsplit(" ", 1)[0] + "..."
        )
    return prefix + summary


def analyze_feedback(feedback):
    aspect = identify_aspect(feedback)
    return {
        "aspect": aspect,
        "insight": create_insight(feedback, aspect),
    }
