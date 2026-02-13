require 'xcodeproj'

project_path = File.expand_path('../HealthBridge.xcodeproj', __FILE__)
project = Xcodeproj::Project.open(project_path)

# Find the main app target
target = project.targets.find { |t| t.name == 'HealthBridge' }
abort "Could not find HealthBridge target" unless target

# Find or create the Services group under the HealthBridge group
main_group = project.main_group
app_group = main_group.find_subpath('HealthBridge', false) || main_group
services_group = app_group.find_subpath('Services', false) || app_group.new_group('Services', 'HealthBridge/Services')

# Services directory path
services_dir = File.expand_path('../HealthBridge/Services', __FILE__)

# Get all ClinicsData files
clinic_files = Dir.glob(File.join(services_dir, 'ClinicsData_Part*.swift')).sort

puts "Found #{clinic_files.count} clinic data files"

# Get existing file references to avoid duplicates
existing_paths = services_group.files.map(&:real_path).map(&:to_s)

added = 0
clinic_files.each do |file_path|
  next if existing_paths.include?(file_path)

  file_ref = services_group.new_file(file_path)
  target.source_build_phase.add_file_reference(file_ref)
  added += 1
end

puts "Added #{added} new file references"
project.save
puts "Project saved successfully"
