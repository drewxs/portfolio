import { Octokit } from "@octokit/core";

export const getRepos = async () => {
  const octokit = new Octokit({ auth: process.env.PERSONAL_ACCESS_TOKEN });
  const res = await octokit.request(`GET /user/repos`, {
    type: "public",
    page: 1,
    per_page: 18,
    sort: "created",
    direction: "desc",
  });
  return res.data;
};
