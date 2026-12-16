def evaluate_complaint_rules(category: str, description: str = "", is_duplicate: bool = False):
    """
    Determines the responsible department and priority level based on
    AI-detected category, description keywords, and duplicate status.
    """
    # 1. Department Recommendation Mapping
    department_map = {
        "road_damage": "Road Development Department",
        "garbage": "Solid Waste Management Department",
        "blocked_drain": "Drainage & Water Works Department",
        "damaged_streetlight": "Electrical & Street Lighting Department"
    }
    recommended_department = department_map.get(category, "General Municipal Administration")

    # 2. Rule-Based Priority Assessment
    priority = "Medium"  # Default priority
    desc_lower = (description or "").lower()

    # High-risk keywords
    high_risk_keywords = ["accident", "danger", "flood", "overflow", "live wire", "spark", "blocked completely", "urgent", "hospital", "school"]
    
    if any(word in desc_lower for word in high_risk_keywords):
        priority = "High"
    elif category in ["blocked_drain", "damaged_streetlight"]:
        # Safety & health hazards get Medium-High priority by default
        priority = "Medium"
    elif category == "garbage":
        priority = "Low" if not is_duplicate else "Medium"

    # If multiple citizens report the same issue (duplicate), escalate priority!
    if is_duplicate and priority == "Medium":
        priority = "High"

    return {
        "recommended_department": recommended_department,
        "priority": priority
    }