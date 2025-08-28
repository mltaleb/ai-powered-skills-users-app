import { useState } from "react";
import {
  Dialog, DialogSurface, DialogTitle, DialogBody, DialogActions,
  Button, Textarea, Spinner, TagGroup, Tag, Text, Label,
} from "@fluentui/react-components";
import { type Utilisateurs } from "../Models/UtilisateursModel";
import { suggestSkillsFromText } from "../AI/aiService";
import { UtilisateursService } from "../Services/UtilisateursService";

interface SkillsModalProps {
  user: Utilisateurs | null;
  onClose: () => void;
  onSave: () => void;
}

export const SkillsModal = ({ user, onClose, onSave }: SkillsModalProps) => {
  const [skills, setSkills] = useState<string[]>(
    user?.Skills?.split(",").map(s => s.trim()).filter(Boolean) || []
  );
  const [projectText, setProjectText] = useState("");
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

    const handleSuggest = async () => {
    if (!projectText) return;
    setIsSuggesting(true);
    setError(null);
    try {
      const suggested = await suggestSkillsFromText(projectText);
      setSkills(currentSkills => [...new Set([...currentSkills, ...suggested])]);
    } catch (e) {
      console.error(e);
      setError("Failed to get AI suggestions. Please try again.");
    } finally {
      setIsSuggesting(false);
    }
  };
  const handleSave = async () => {
    if (!user?.ID) return;
    setIsSaving(true);
    setError(null);
    try {
      await UtilisateursService.update(String(user.ID), {
        Skills: skills.join(", "),
      });
      onSave();
    } catch (e) {
      console.error(e);
      setError("Failed to save skills. Please check your permissions.");
    } finally {
      setIsSaving(false);
    }
  };
    if (!user) return null;

  return (
    <Dialog open modalType="modal" onOpenChange={onClose}>
      <DialogSurface>
        <DialogBody>
         <DialogTitle>Edit Skills for {user.Title}</DialogTitle>

          <Label htmlFor="project-desc">
            Get AI suggestions from a project description:
          </Label>
          <Textarea
            id="project-desc"
            value={projectText}
            onChange={e => setProjectText(e.target.value)}
            placeholder="e.g., Managed a cross-functional team to deploy a new CRM system using Dynamics 365 and Power Automate..."
            style={{ minHeight: "120px", width: "100%", margin: "8px 0" }}
          />
          <Button
            onClick={handleSuggest}
            appearance="primary"
            disabled={isSuggesting || !projectText}
          >
            {isSuggesting ? (
              <Spinner size="tiny" />
            ) : (
              "✨ Suggest Skills with AI"
            )}
          </Button>

          <hr
            style={{
              margin: "20px 0",
              border: "none",
              borderTop: "1px solid #e0e0e0",
            }}
          />

          <Label>Current Skills:</Label>
          <TagGroup style={{ marginTop: "8px" }}>
            {skills.length > 0 ? (
              skills.map(skill => <Tag key={skill}>{skill}</Tag>)
            ) : (
              <Text size={200}>No skills yet.</Text>
            )}
          </TagGroup>

          {error && (
            <Text style={{ color: "red", marginTop: "10px" }}>{error}</Text>
          )}

          <DialogActions>
            <Button onClick={onClose} appearance="secondary">
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              appearance="primary"
              disabled={isSaving}
            >
              {isSaving ? <Spinner size="tiny" /> : "Save"}
            </Button>
          </DialogActions>
        </DialogBody>
      </DialogSurface>
    </Dialog>
  );
};