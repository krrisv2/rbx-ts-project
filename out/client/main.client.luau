-- Compiled with roblox-ts v3.0.0
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local ReplicatedStorage = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "services").ReplicatedStorage
local Skeleton = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "skeleton")
local Components = ReplicatedStorage.TS:FindFirstChild("components")
Skeleton.Chunks.Boot(Components, nil)
