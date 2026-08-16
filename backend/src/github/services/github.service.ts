import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { GithubProfileRes } from '../interfaces/github-profile.interface';

@Injectable()
export class GithubService {
    constructor(private readonly configService: ConfigService) {}

    getProfile(): GithubProfileRes {
        const username = this.configService.get<string>('GITHUB_USERNAME');
        const avatarUrl = this.configService.get<string>('GITHUB_AVATAR_URL');
        const profileUrl = this.configService.get<string>('GITHUB_PROFILE_URL');

        if (!username || !avatarUrl || !profileUrl) {
            throw new Error('Missing GitHub profile configuration');
        }

        return {
            username,
            avatarUrl,
            profileUrl,
        };
    }
}
