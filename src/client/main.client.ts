import { ReplicatedStorage } from "@rbxts/services";
import Skeleton from "shared/skeleton";

const Components = ReplicatedStorage.TS.FindFirstChild("components") as Instance;
Skeleton.Chunks.Boot(Components, undefined);
