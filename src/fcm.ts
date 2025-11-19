import { importPKCS8, SignJWT } from "jose";
import firebaseServiceAccount from "../secret.json";
import type * as fcm from "./fcpApiType";

// This is not safe for production use without proper error handling and token caching
// as it embeds private keys and generates tokens on bundle time.
// For dev purposes only.
const privateKey = await importPKCS8(
    firebaseServiceAccount.private_key,
    "RS256",
);
if (!import.meta.env.DEV) {
    throw new Error("This module is for development purposes only.");
}

export async function generateAccessToken(
    ttl: number = 60 * 60,
): Promise<string> {
    const jwt = await new SignJWT({
        scope: "https://www.googleapis.com/auth/firebase.messaging",
    })
        .setProtectedHeader({ alg: "RS256" })
        .setIssuer(firebaseServiceAccount.client_email)
        .setSubject(firebaseServiceAccount.client_email)
        .setAudience("https://oauth2.googleapis.com/token")
        .setExpirationTime(`${ttl}s`)
        .setIssuedAt()
        .sign(privateKey);

    const response = await fetch("https://oauth2.googleapis.com/token", {
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
            grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
            assertion: jwt,
        }),
        method: "POST",
    });

    interface TokenResponse {
        access_token: string;
        expires_in: number;
        token_type: string;
        scope: string;
    }
    const data = await response.json<TokenResponse>();
    /* example response(success):
    {
        "access_token": "1/8xbJqaOZXSUZbHLl5EOtu1pxz3fmmetKx9W8CV4t79M",
        "scope": "https://www.googleapis.com/auth/prediction"
        "token_type": "Bearer",
        "expires_in": 3600
    }
     */
    if (!response.ok) {
        throw new Error(
            `Failed to fetch access token: ${JSON.stringify(data)}`,
        );
    }

    // ❗ 중요! 받아온 access_token을 돌려주자!
    return data.access_token;
}

export class FCMClient {
    private projectId: string;
    private accessToken: string | null = null;

    constructor(projectId: string) {
        this.projectId = projectId;
    }

    // Access Token을 받아오거나, 없으면 새로 생성하는 함수
    private async getAccessToken(): Promise<string> {
        // 실제로는 토큰을 캐싱하고 만료 시간을 체크하는 로직이 있으면 더 좋아!
        if (!this.accessToken) {
            this.accessToken = await generateAccessToken();
        }
        return this.accessToken;
    }

    // 토픽에 메시지를 보내는 함수!
    async publishToTopic({
        topic,
        title,
        body,
        dryRun = false,
    }: {
        topic: string;
        title: string;
        body: string;
        dryRun: boolean;
    }) {
        const token = await this.getAccessToken();
        const fcmEndpoint = `https://fcm.googleapis.com/v1/projects/${this.projectId}/messages:send`;
        const requestBody = {
            validate_only: dryRun,
            message: {
                topic: topic,
                notification: {
                    title: title,
                    body: body,
                },
            },
        } satisfies fcm.SendMessageRequest;
        const response = await fetch(fcmEndpoint, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(requestBody),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(`FCM API Error: ${JSON.stringify(errorData)}`);
        }

        console.log("Message sent successfully!");
        return response.json<fcm.Message>();
    }
}
