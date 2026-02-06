from db import get_connection

LEVEL_SCORE = {
    "beginner": 1,
    "intermediate": 2,
    "expert": 3
}

def find_matches(user_id: str):
    conn = get_connection()
    cur = conn.cursor()

    # Skills user wants to learn
    cur.execute("""
        SELECT skill_name, level
        FROM skills
        WHERE user_id = %s AND type = 'learn'
    """, (user_id,))
    wants = cur.fetchall()

    matches = []

    for skill, level in wants:
        cur.execute("""
            SELECT user_id, level
            FROM skills
            WHERE skill_name = %s AND type = 'teach'
              AND user_id != %s
        """, (skill, user_id))

        teachers = cur.fetchall()

        for teacher_id, teacher_level in teachers:
            score = LEVEL_SCORE[teacher_level] - LEVEL_SCORE[level]
            if score >= 0:
                matches.append({
                    "teacher_id": teacher_id,
                    "skill": skill,
                    "score": score
                })

    cur.close()
    conn.close()
    return matches
