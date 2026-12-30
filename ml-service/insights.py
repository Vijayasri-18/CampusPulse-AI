import re

ASPECT_PATTERNS = (
    (
        "Teaching",
        re.compile(
            r"\b(?:teach(?:er|ing)?|instructor|professor|lectur(?:e|er)|"
            r"class|course|lesson|tutor(?:ing)?)\b",
            re.IGNORECASE,
        ),
    ),
    (
        "Infrastructure",
        re.compile(
            r"\b(?:infrastructure|building|road|path|sidewalk|parking|"
            r"wi[\s-]?fi|network|internet|electrical|plumbing|signage|"
            r"elevator|lift)\b",
            re.IGNORECASE,
        ),
    ),
    (
        "Events",
        re.compile(
            r"\b(?:event|workshop|festival|seminar|fair|conference|"
            r"orientation|concert|activities|activity)\b",
            re.IGNORECASE,
        ),
    ),
    (
        "Facilities",
        re.compile(
            r"\b(?:facilit(?:y|ies)|classroom|laborator(?:y|ies)|lab|"
            r"library|cafeteria|dining hall|bathroom|restroom|washroom|"
            r"equipment|seating|chairs?|desks?|projector|auditorium|"
            r"sports center|gym|shuttle|counseling center|health center)\b",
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
