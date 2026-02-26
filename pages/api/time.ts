import type { NextApiRequest, NextApiResponse } from "next";

type TimeResponse = {
  unixMs: number;
  isoUtc: string;
};

export default function handler(
  _req: NextApiRequest,
  res: NextApiResponse<TimeResponse>
) {
  const now = Date.now();

  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
  res.status(200).json({
    unixMs: now,
    isoUtc: new Date(now).toISOString()
  });
}
