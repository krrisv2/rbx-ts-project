-- Compiled with roblox-ts v3.0.0
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local Players = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "services").Players
local ToolController = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "components", "tool")
local player = Players.LocalPlayer
local function onAdded(character)
	local humanoid = character:FindFirstChildOfClass("Humanoid")
	local testTool = ToolController.create("TestTool", character)
	if testTool then
		testTool.CanBeDropped = false
		testTool.RequiresHandle = false
	end
	if humanoid then
		humanoid.WalkSpeed = 24
	end
end
local function onRemoved(character)
	ToolController.destroyAll()
	print(" Character removed: ", character.Name)
end
local Character = {
	Initiate = function()
		local character = player.Character
		if character ~= nil then
			onAdded(character)
		end
		player.CharacterAdded:Connect(onAdded)
		player.CharacterRemoving:Connect(onRemoved)
	end,
	Start = function() end,
}
return Character
