import _ky, { HTTPError } from "ky";

import { DonutCommentDtoList, DonutDto, DonutDtoList } from "@/types";

const ky = _ky.extend({
  retry: 0,
  timeout: 5000,
});

export const fetchDonutDetails = async (donutId: string) => {
  "use cache"; // <-- fetch donut does not appear any longer
  try {
    console.log("Loading Donut", donutId);
    const response = await ky
      .get(`http://localhost:7200/api/donuts/${donutId}?slow=r10`)
      .json();
    return DonutDto.parse(response);
  } catch (err) {
    if (err instanceof HTTPError && err.response?.status === 404) {
      return null;
    }
    throw err;
  }
};

export const fetchComments = async (donutId: string) => {
  // ACHTUNG! fetchDonutDetailsOpts slow=0 setzen
  const r = await ky
    .get(`http://localhost:7200/api/donuts/${donutId}/comments?slow=0`)
    .json();
  return DonutCommentDtoList.parse(r);
};

type FetchDonutListOptsArgs = "" | "name" | "likes";

export const fetchDonutList = async (orderBy: FetchDonutListOptsArgs = "") => {
  const response = await ky
    .get("http://localhost:7200/api/donuts?orderBy=" + orderBy)
    .json();
  return DonutDtoList.parse(response);
};

export const saveDonutLike = async (donutId: string) => {
  const response = await ky
    .put(`http://localhost:7200/api/donuts/${donutId}/likes?slow=3000`)
    .json();
  return DonutDto.parse(response);
};
