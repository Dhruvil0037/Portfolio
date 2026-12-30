import { Body, Container, Head, Heading, Hr, Html, Preview, Text } from "@react-email/components";

type Props = { email: string; message: string };

export default function ContactFormEmail({ email, message }: Props) {
  return (
    <Html lang="en">
      <Head />
      <Preview>{message.slice(0, 120)}</Preview>
      <Body style={{ background: "#f6f5fd", color: "#15122b", fontFamily: "system-ui, sans-serif", padding: "24px 0" }}>
        <Container style={{ background: "#ffffff", borderRadius: 16, padding: 32 }}>
          <Heading style={{ fontSize: 24, margin: 0 }}>New message from your portfolio</Heading>
          <Text style={{ fontSize: 16, lineHeight: 1.6, whiteSpace: "pre-wrap" }}>{message}</Text>
          <Hr />
          <Text style={{ fontSize: 14 }}>From {email}. Reply to this email to answer them.</Text>
        </Container>
      </Body>
    </Html>
  );
}
