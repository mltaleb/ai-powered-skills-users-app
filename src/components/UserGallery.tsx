import {
  Text,
  makeStyles,
  Avatar,
  TagGroup,
  Tag,
  Button,
} from "@fluentui/react-components"
import { Edit24Regular } from "@fluentui/react-icons"
import { type Utilisateurs } from "../Models/UtilisateursModel"
import { neumorphism } from "../styles"

interface UserGalleryProps {
  users: Utilisateurs[]
  onEditSkills: (user: Utilisateurs) => void
}
const useStyles = makeStyles({
  wrapper: {
    width: "100%",
    height: "100%", // Take up the full height provided by the parent .content-area
    display: "flex",
    flexDirection: "column",
  },
  title: {
    textAlign: "center",
    fontSize: "36px",
    fontWeight: "600",
    color: "#242424",
    marginBottom: "40px",
  },
  grid: {
    flexGrow: 1, // Make the grid take up all available vertical space
    overflowY: "auto", // Enable vertical scrolling ONLY for the grid
    paddingRight: "15px", // Add space for the scrollbar so it doesn't overlap cards
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
    gap: "24px",
  },
  userCard: {
    backgroundColor: "white",
    padding: "16px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    "&:hover": {
      transform: "translateY(-4px)",
      boxShadow: `10px 10px 20px #a3b1c6, -10px -10px 20px #ffffff`,
    },
    ...neumorphism.raised,
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  userInfo: {
    display: "flex",
    flexDirection: "column",
  },
  userName: {
    fontWeight: "600",
    color: "#242424",
  },
  userEmail: {
    color: "#616161",
  },
  skillsContainer: {
    minHeight: "32px", // Reserve space for tags to prevent card resizing
  },
  footer: {
    marginTop: "auto",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
})

export const UserGallery = ({ users, onEditSkills }: UserGalleryProps) => {
  const styles = useStyles()

  return (
    <div className={styles.wrapper}>
      {/* Title is missing here, we'll add it later */}
      <div className={styles.grid}>
        {users.map(user => {
          const displayName = String(
            user.Employee?.DisplayName || user.Title || ""
          )
          const pictureUrl = user.Employee?.Picture as string | undefined
          const skills =
            user.Skills?.split(",")
              .map(s => s.trim())
              .filter(Boolean) || []

          return (
            <div key={user.ID} className={styles.userCard}>
              <div className={styles.header}>
                <Avatar name={displayName} image={{ src: pictureUrl }} />
                <div className={styles.userInfo}>
                  <Text className={styles.userName}>{displayName}</Text>
                  <Text size={200} className={styles.userEmail}>
                    {user.Employee?.Email || user.Email}
                  </Text>
                </div>
              </div>

              <div className={styles.skillsContainer}>
                <TagGroup>
                  {skills.length > 0 ? (
                    skills
                      .slice(0, 3)
                      .map(skill => <Tag key={skill}>{skill}</Tag>)
                  ) : (
                    <Text size={200}>No skills listed</Text>
                  )}
                </TagGroup>
              </div>

              <div className={styles.footer}>
                <Text size={200} truncate>
                  {user.Employee?.JobTitle || ""}
                </Text>
                <Button
                  icon={<Edit24Regular />}
                  appearance="subtle"
                  onClick={() => onEditSkills(user)}
                >
                  Edit Skills
                </Button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
