import { Text } from "react-native";
import { ActionButton } from "../../../shared/components/ActionButton";
import { PageTitle } from "../../../shared/components/PageTitle";
import { Panel } from "../../../shared/components/Panel";
import { TextField } from "../../../shared/components/TextField";
import { sharedStyles } from "../../../shared/styles/components";
import { profileStyles as styles } from "../styles/profile";
import type { ProfileScreenProps } from "../types/screens";

export function ProfileScreen({
  notice,
  profile,
  saveProfile,
  setProfileField,
}: ProfileScreenProps) {
  return (
    <>
      <PageTitle
        description="Your details and preferences are kept for this session only."
        eyebrow="MAKE YOURSELF AT HOME"
        title="Profile"
      />
      <Panel>
        <Text style={[sharedStyles.regularHeading, { marginBottom: 4 }]}>Personal details</Text>
        <TextField
          label="Full name"
          onChangeText={(value) => setProfileField("name", value)}
          value={profile.name}
        />
        <TextField
          keyboardType="email-address"
          label="Email address"
          onChangeText={(value) => setProfileField("email", value)}
          value={profile.email}
        />
        <TextField
          keyboardType="phone-pad"
          label="Phone number"
          onChangeText={(value) => setProfileField("phone", value)}
          value={profile.phone}
        />
        <ActionButton onPress={saveProfile} title="Save details" />
        {notice ? <Text style={styles.notice}>{notice}</Text> : null}
      </Panel>
    </>
  );
}
