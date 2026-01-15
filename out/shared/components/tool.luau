-- Compiled with roblox-ts v3.0.0
local collection = {}
local Tool = {
	create = function(name, parent)
		local _name = name
		if collection[_name] then
			local _name_1 = name
			return collection[_name_1]
		end
		print("Creating tool: ", name)
		local tool = Instance.new("Tool")
		tool.Name = name
		tool.Parent = parent
		return tool
	end,
	destroy = function(name)
		local _name = name
		local tool = collection[_name]
		if tool ~= nil then
			tool:Destroy()
			local _name_1 = name
			collection[_name_1] = nil
		end
	end,
	destroyAll = function()
		-- ▼ ReadonlyMap.forEach ▼
		local _callback = function(tool, name)
			tool:Destroy()
			local _name = name
			collection[_name] = nil
		end
		for _k, _v in collection do
			_callback(_v, _k, collection)
		end
		-- ▲ ReadonlyMap.forEach ▲
	end,
	Start = function() end,
	Initiate = function() end,
}
return Tool
