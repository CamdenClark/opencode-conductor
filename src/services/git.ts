import { $ } from "bun"

export class GitService {
  static async cloneRepository(url: string, localPath: string, branch = "main"): Promise<void> {
    try {
      await $`git clone --branch ${branch} ${url} ${localPath}`
    } catch (error) {
      throw new Error(`Failed to clone repository: ${error}`)
    }
  }

  static async createWorktree(repoPath: string, worktreePath: string, branch = "main"): Promise<void> {
    try {
      await $`cd ${repoPath} && git worktree add ${worktreePath} ${branch}`
    } catch (error) {
      throw new Error(`Failed to create worktree: ${error}`)
    }
  }

  static async removeWorktree(repoPath: string, worktreePath: string): Promise<void> {
    try {
      await $`cd ${repoPath} && git worktree remove ${worktreePath}`
    } catch (error) {
      throw new Error(`Failed to remove worktree: ${error}`)
    }
  }

  static async getCurrentBranch(repoPath: string): Promise<string> {
    try {
      const result = await $`cd ${repoPath} && git branch --show-current`.text()
      return result.trim()
    } catch (error) {
      throw new Error(`Failed to get current branch: ${error}`)
    }
  }

  static async pullLatest(repoPath: string): Promise<void> {
    try {
      await $`cd ${repoPath} && git pull`
    } catch (error) {
      throw new Error(`Failed to pull latest changes: ${error}`)
    }
  }
}