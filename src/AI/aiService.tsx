// src/services/aiService.ts

// The URL of our Power Automate Flow. In a real app, we'd store this securely.
const flowUrl =""

/**
 * Calls a Power Automate Flow directly to get skill suggestions.
 */
export async function suggestSkillsFromText(
  description: string
): Promise<string[]> {
  if (!flowUrl) {
    throw new Error("The Flow URL is not configured.")
  }

  try {
    const requestBody = {
      description: description,
    }

    const response = await fetch(flowUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error("Error response from Flow:", errorText)
      throw new Error(
        "Failed to get a successful response from the Power Automate Flow."
      )
    }

    const skillsText: string = await response.text()

    if (skillsText) {
      const cleanText = skillsText.replace(/^"|"$/g, "")
      return cleanText
        .split(",")
        .map(skill => skill.trim())
        .filter(Boolean)
    }

    return []
  } catch (error) {
    console.error("Error calling Power Automate Flow:", error)
    throw new Error("Failed to get suggestions from the Flow.")
  }
}
