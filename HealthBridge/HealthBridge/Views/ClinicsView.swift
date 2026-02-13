import SwiftUI
import MapKit

struct ClinicsView: View {
    @StateObject private var viewModel = ClinicsViewModel()
    @State private var selectedView: ViewMode = .grid
    @State private var showAddClinic = false
    @AppStorage("hideClinicDisclaimer") private var hideDisclaimer = false
    
    enum ViewMode {
        case grid, map
    }
    
    var body: some View {
        VStack(spacing: 0) {
            // Header
            VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                HStack {
                    VStack(alignment: .leading) {
                        Text("Find a Clinic")
                            .font(.appTitle())
                            .foregroundColor(.textPrimary)
                        Text("Locate affordable healthcare providers in your area")
                            .font(.appBody())
                            .foregroundColor(.textMuted)
                    }
                    
                    Spacer()
                    
                    Button(action: { showAddClinic = true }) {
                        HStack {
                            Image(systemName: "plus")
                            Text("Add Clinic")
                        }
                        .glassButtonStyle()
                    }
                }
            }
            .padding(AppTheme.spacingMD)
            
            // Filters
            filtersSection
            
            // View Toggle & Results Count
            HStack {
                Text("\(viewModel.filteredClinics.count) clinics found")
                    .font(.appCaption())
                    .foregroundColor(.textMuted)
                
                Spacer()
                
                Picker("View", selection: $selectedView) {
                    Label("Grid View", systemImage: "square.grid.2x2")
                        .tag(ViewMode.grid)
                    Label("Map View", systemImage: "map")
                        .tag(ViewMode.map)
                }
                .pickerStyle(SegmentedPickerStyle())
                .frame(width: 200)
            }
            .padding(.horizontal, AppTheme.spacingMD)
            .padding(.vertical, AppTheme.spacingSM)
            
            // Content
            if viewModel.isLoading {
                LoadingView(message: "Loading clinics...")
            } else if let error = viewModel.errorMessage {
                ErrorView(message: error) {
                    viewModel.loadClinics()
                }
            } else {
                if selectedView == .grid {
                    gridView
                } else {
                    mapView
                }
            }
            
            if !hideDisclaimer {
                disclaimerSection
            }
        }
        .background(Color.siteBg)
        .navigationTitle("Clinics")
        .navigationBarTitleDisplayMode(.inline)
        .sheet(isPresented: $showAddClinic) {
            AddClinicSheet()
        }
        .onAppear {
            viewModel.loadClinics()
        }
    }
    
    // MARK: - Filters Section
    private var filtersSection: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: AppTheme.spacingSM) {
                // Search
                HStack {
                    Image(systemName: "magnifyingglass")
                        .foregroundColor(.textMuted)
                    TextField("Search by name, city, or address", text: $viewModel.searchTerm)
                        .font(.appCaption())
                }
                .padding(AppTheme.spacingSM)
                .frame(width: 200)
                .background(Color.inputBg)
                .cornerRadius(AppTheme.cornerRadius)
                
                // State Filter
                FilterPicker(
                    title: "State",
                    selection: $viewModel.selectedState,
                    options: viewModel.availableStates
                )
                
                // Specialty Filter
                FilterPicker(
                    title: "Specialty",
                    selection: $viewModel.selectedSpecialty,
                    options: viewModel.availableSpecialties
                )
                
                // Type Filter
                FilterPicker(
                    title: "Clinic Type",
                    selection: $viewModel.selectedType,
                    options: viewModel.availableTypes
                )
                
                // Insurance Filter
                FilterPicker(
                    title: "Insurance",
                    selection: $viewModel.selectedInsurance,
                    options: viewModel.availableInsurance
                )
                
                // Price Slider
                VStack(alignment: .leading, spacing: 2) {
                    Text("Max Price: $\(Int(viewModel.maxPrice))")
                        .font(.caption2)
                        .foregroundColor(.textMuted)
                    Slider(value: $viewModel.maxPrice, in: 0...100, step: 5)
                        .frame(width: 100)
                        .tint(.primaryBlue)
                }
                .padding(AppTheme.spacingSM)
                .background(Color.inputBg)
                .cornerRadius(AppTheme.cornerRadius)
            }
            .padding(.horizontal, AppTheme.spacingMD)
        }
        .padding(.vertical, AppTheme.spacingSM)
        .background(Color.cardBg)
    }
    
    // MARK: - Grid View
    private var gridView: some View {
        ScrollView {
            LazyVGrid(columns: [
                GridItem(.flexible()),
                GridItem(.flexible())
            ], spacing: AppTheme.spacingMD) {
                ForEach(viewModel.filteredClinics) { clinic in
                    NavigationLink(destination: ClinicDetailView(clinic: clinic)) {
                        ClinicCardView(clinic: clinic)
                    }
                    .buttonStyle(PlainButtonStyle())
                }
            }
            .padding(AppTheme.spacingMD)
        }
    }
    
    // MARK: - Map View
    private var mapView: some View {
        ClinicMapView(clinics: viewModel.filteredClinics)
    }
    
    // MARK: - Disclaimer
    private var disclaimerSection: some View {
        ZStack(alignment: .topTrailing) {
            VStack(spacing: AppTheme.spacingSM) {
                Text("Note: This clinic database is a gradual rollout feature. While we strive to include comprehensive healthcare facilities across all 50 states, our database may not include every clinic or healthcare provider in your area.")
                    .font(.caption2)
                    .foregroundColor(.textMuted)
                    .multilineTextAlignment(.center)
                
                Text("If you know of a clinic that should be listed, please use the 'Add Clinic' button above to submit it for review.")
                    .font(.caption2)
                    .foregroundColor(.textMuted)
                    .italic()
                    .multilineTextAlignment(.center)
            }
            .padding(AppTheme.spacingMD)
            .padding(.trailing, 20)
            
            Button(action: {
                withAnimation {
                    hideDisclaimer = true
                }
            }) {
                Image(systemName: "xmark")
                    .font(.caption2)
                    .foregroundColor(.textMuted)
                    .padding(6)
                    .background(Color.textMuted.opacity(0.1))
                    .clipShape(Circle())
            }
            .padding(8)
        }
        .background(Color.cardBg)
        .overlay(
            RoundedRectangle(cornerRadius: AppTheme.cornerRadius)
                .strokeBorder(style: StrokeStyle(lineWidth: 1, dash: [5]))
                .foregroundColor(.textMuted.opacity(0.3))
        )
        .padding(AppTheme.spacingMD)
    }
}

// MARK: - Filter Picker
struct FilterPicker: View {
    let title: String
    @Binding var selection: String
    let options: [String]

    private var pluralTitle: String {
        if title == "Specialty" {
            return "Specialties"
        }
        return "\(title)s"
    }

    var body: some View {
        Menu {
            Button("All \(pluralTitle)") {
                selection = "all"
            }
            ForEach(options, id: \.self) { option in
                Button(option) {
                    selection = option
                }
            }
        } label: {
            HStack {
                Text(selection == "all" ? title : selection)
                    .font(.caption)
                    .foregroundColor(.textPrimary)
                    .lineLimit(1)
                Image(systemName: "chevron.down")
                    .font(.caption2)
                    .foregroundColor(.textMuted)
            }
            .padding(AppTheme.spacingSM)
            .background(Color.inputBg)
            .cornerRadius(AppTheme.cornerRadius)
        }
    }
}

// MARK: - Clinic Card View
struct ClinicCardView: View {
    let clinic: Clinic
    
    private var locationText: String {
        if !clinic.city.isEmpty && !clinic.state.isEmpty {
            return "\(clinic.city), \(clinic.state)"
        } else if !clinic.state.isEmpty {
            return clinic.state
        } else if !clinic.city.isEmpty {
            return clinic.city
        } else {
            // Extract from address as fallback
            let parts = clinic.location.address.components(separatedBy: ", ")
            if parts.count >= 2 {
                return parts.suffix(2).joined(separator: ", ")
            }
            return clinic.location.address
        }
    }
    
    var body: some View {
        VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
            // Name and Type
            Text(clinic.name)
                .font(.headline)
                .foregroundColor(.textPrimary)
                .lineLimit(2)
            
            if !clinic.type.isEmpty {
                Text(clinic.type)
                    .font(.caption)
                    .foregroundColor(.primaryBlue)
            }
            
            // Location
            HStack {
                Image(systemName: "mappin")
                    .font(.caption)
                    .foregroundColor(.textMuted)
                Text(locationText)
                    .font(.caption)
                    .foregroundColor(.textSecondary)
                    .lineLimit(1)
            }
            
            // Phone (if available)
            if !clinic.phone.isEmpty {
                HStack {
                    Image(systemName: "phone")
                        .font(.caption)
                        .foregroundColor(.textMuted)
                    Text(clinic.phone)
                        .font(.caption)
                        .foregroundColor(.textSecondary)
                }
            } else if !clinic.contact.isEmpty {
                HStack {
                    Image(systemName: "phone")
                        .font(.caption)
                        .foregroundColor(.textMuted)
                    Text(clinic.contact)
                        .font(.caption)
                        .foregroundColor(.textSecondary)
                }
            }
            
            // Rating
            if let rating = clinic.rating, rating > 0 {
                HStack {
                    StarRating(rating: rating, size: 12)
                    Text("(\(clinic.reviewCount ?? 0))")
                        .font(.caption2)
                        .foregroundColor(.textMuted)
                }
            }
            
            Spacer()
            
            // Specialties
            if !clinic.specialties.isEmpty {
                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: 4) {
                        ForEach(clinic.specialties.prefix(3), id: \.self) { specialty in
                            Text(specialty)
                                .font(.caption2)
                                .foregroundColor(.primaryBlue)
                                .padding(.horizontal, 6)
                                .padding(.vertical, 2)
                                .background(Color.primaryBlueLight)
                                .cornerRadius(8)
                        }
                    }
                }
            }
        }
        .padding(AppTheme.spacingMD)
        .frame(minHeight: 180)
        .glassCard()
    }
}

// MARK: - Clinic Map View
struct ClinicMapView: View {
    let clinics: [Clinic]
    @State private var position: MapCameraPosition = .region(MKCoordinateRegion(
        center: CLLocationCoordinate2D(latitude: 39.8283, longitude: -98.5795),
        span: MKCoordinateSpan(latitudeDelta: 30, longitudeDelta: 30)
    ))
    @State private var currentSpan: Double = 30

    private let zoomThreshold: Double = 8.0

    private var shouldShowClinics: Bool {
        currentSpan < zoomThreshold
    }

    private var isZoomedIn: Bool {
        currentSpan < 2.0
    }

    private var visibleClinics: [Clinic] {
        guard shouldShowClinics else { return [] }
        return clinics
    }

    var body: some View {
        ZStack {
            Map(position: $position) {
                ForEach(visibleClinics) { clinic in
                    if isZoomedIn {
                        Annotation(clinic.name, coordinate: CLLocationCoordinate2D(
                            latitude: clinic.location.lat, longitude: clinic.location.lng
                        )) {
                            VStack(spacing: 2) {
                                Image(systemName: "mappin.circle.fill")
                                    .font(.title2)
                                    .foregroundColor(.primaryBlue)
                                Text(clinic.name)
                                    .font(.caption2)
                                    .foregroundColor(.textPrimary)
                                    .lineLimit(1)
                                    .padding(.horizontal, 4)
                                    .padding(.vertical, 2)
                                    .background(Color.white.opacity(0.9))
                                    .cornerRadius(4)
                            }
                        }
                    } else {
                        Annotation("", coordinate: CLLocationCoordinate2D(
                            latitude: clinic.location.lat, longitude: clinic.location.lng
                        )) {
                            Image(systemName: "mappin.circle.fill")
                                .font(.caption)
                                .foregroundColor(.primaryBlue)
                        }
                    }
                }
            }
            .onMapCameraChange { context in
                currentSpan = context.region.span.latitudeDelta
            }

            if !shouldShowClinics {
                VStack {
                    Spacer()
                    HStack(spacing: 6) {
                        Image(systemName: "map.magnifyingglass")
                        Text("Zoom in to see clinics")
                            .font(.subheadline)
                    }
                    .padding(.horizontal, 16)
                    .padding(.vertical, 10)
                    .background(.regularMaterial)
                    .cornerRadius(20)
                    .padding(.bottom, 40)
                }
            }
        }
    }
}

// MARK: - Clinic Detail View
struct ClinicDetailView: View {
    let clinic: Clinic
    
    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
                // Header
                VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                    Text(clinic.name)
                        .font(.appHeadline())
                        .foregroundColor(.textPrimary)
                    
                    if !clinic.type.isEmpty {
                        Text(clinic.type)
                            .font(.appBody())
                            .foregroundColor(.primaryBlue)
                    }
                    
                    if let rating = clinic.rating, rating > 0 {
                        HStack {
                            StarRating(rating: rating)
                            Text("(\(clinic.reviewCount ?? 0) reviews)")
                                .font(.appCaption())
                                .foregroundColor(.textMuted)
                        }
                    }
                }
                .padding(AppTheme.spacingLG)
                .frame(maxWidth: .infinity, alignment: .leading)
                .glassCard()
                
                // Contact Info
                VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                    Text("Contact Information")
                        .font(.headline)
                        .foregroundColor(.textPrimary)
                    
                    InfoRow(icon: "mappin", text: clinic.location.address)
                    
                    if !clinic.phone.isEmpty {
                        InfoRow(icon: "phone", text: clinic.phone)
                    } else if !clinic.contact.isEmpty {
                        InfoRow(icon: "phone", text: clinic.contact)
                    }
                    
                    if !clinic.website.isEmpty {
                        InfoRow(icon: "globe", text: clinic.website)
                    }
                    
                    if !clinic.hours.isEmpty {
                        InfoRow(icon: "clock", text: clinic.hours)
                    }
                }
                .padding(AppTheme.spacingLG)
                .glassCard()
                
                // Specialties
                if !clinic.specialties.isEmpty {
                    VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                        Text("Specialties")
                            .font(.headline)
                            .foregroundColor(.textPrimary)
                        
                        FlowLayout(clinic.specialties) { specialty in
                            Badge(text: specialty)
                        }
                    }
                    .padding(AppTheme.spacingLG)
                    .glassCard()
                }
                
                // Insurance Accepted
                if !clinic.acceptedInsurance.isEmpty {
                    VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                        Text("Insurance Accepted")
                            .font(.headline)
                            .foregroundColor(.textPrimary)
                        
                        FlowLayout(clinic.acceptedInsurance) { insurance in
                            Badge(text: insurance, color: .successGreen, backgroundColor: Color(hex: "dcfce7"))
                        }
                    }
                    .padding(AppTheme.spacingLG)
                    .glassCard()
                }
                
                // Languages
                if !clinic.languages.isEmpty {
                    VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                        Text("Languages Spoken")
                            .font(.headline)
                            .foregroundColor(.textPrimary)
                        
                        Text(clinic.languages.joined(separator: ", "))
                            .font(.appBody())
                            .foregroundColor(.textSecondary)
                    }
                    .padding(AppTheme.spacingLG)
                    .glassCard()
                }
                
                // Additional Info
                if !clinic.additionalInfo.isEmpty {
                    VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                        Text("Additional Information")
                            .font(.headline)
                            .foregroundColor(.textPrimary)
                        
                        Text(clinic.additionalInfo)
                            .font(.appBody())
                            .foregroundColor(.textSecondary)
                    }
                    .padding(AppTheme.spacingLG)
                    .glassCard()
                }
            }
            .padding(AppTheme.spacingMD)
        }
        .background(Color.siteBg)
        .navigationTitle("Clinic Details")
        .navigationBarTitleDisplayMode(.inline)
    }
}

struct InfoRow: View {
    let icon: String
    let text: String
    
    var body: some View {
        HStack(alignment: .top, spacing: AppTheme.spacingSM) {
            Image(systemName: icon)
                .foregroundColor(.primaryBlue)
                .frame(width: 20)
            Text(text)
                .font(.appBody())
                .foregroundColor(.textSecondary)
        }
    }
}

struct FlowLayout<Data: RandomAccessCollection, Content: View>: View where Data.Element: Hashable {
    let data: Data
    let content: (Data.Element) -> Content
    
    init(_ data: Data, @ViewBuilder content: @escaping (Data.Element) -> Content) {
        self.data = data
        self.content = content
    }
    
    var body: some View {
        LazyVGrid(columns: [GridItem(.adaptive(minimum: 100))], spacing: 8) {
            ForEach(Array(data), id: \.self) { item in
                content(item)
            }
        }
    }
}

// MARK: - Add Clinic Sheet
struct AddClinicSheet: View {
    @Environment(\.dismiss) private var dismiss
    @StateObject private var viewModel = AddClinicViewModel()
    @ObservedObject private var networkManager = NetworkManager.shared
    
    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: AppTheme.spacingLG) {
                    if !networkManager.isOnline {
                        offlineWarning
                    }
                    
                    basicInfoSection
                    locationSection
                    contactSection
                    servicesSection
                    additionalInfoSection
                    
                    submitButton
                }
                .padding(AppTheme.spacingMD)
            }
            .background(Color.siteBg)
            .navigationTitle("Add New Clinic")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .navigationBarLeading) {
                    Button("Cancel") {
                        dismiss()
                    }
                }
            }
            .alert("Success", isPresented: $viewModel.showSuccess) {
                Button("OK") { dismiss() }
            } message: {
                Text("Your clinic submission has been received and will be reviewed by our team.")
            }
            .alert("Error", isPresented: $viewModel.showError) {
                Button("OK") { }
            } message: {
                Text(viewModel.errorMessage)
            }
        }
    }
    
    private var offlineWarning: some View {
        HStack {
            Image(systemName: "wifi.slash")
                .foregroundColor(.orange)
            Text("You're offline. Adding clinics requires an internet connection.")
                .font(.appCaption())
                .foregroundColor(.orange)
        }
        .padding(AppTheme.spacingMD)
        .frame(maxWidth: .infinity)
        .background(Color.orange.opacity(0.1))
        .cornerRadius(AppTheme.cornerRadius)
    }
    
    private var basicInfoSection: some View {
        VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
            Text("Basic Information")
                .font(.headline)
                .foregroundColor(.textPrimary)
            
            GlassTextField(
                label: "Clinic Name",
                placeholder: "e.g., Community Health Center",
                text: $viewModel.name
            )
            
            VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                Text("Clinic Type")
                    .font(.appCaption())
                    .foregroundColor(.textMuted)
                
                Picker("Type", selection: $viewModel.type) {
                    Text("Select Type").tag("")
                    Text("Community Health Center").tag("Community Health Center")
                    Text("Hospital").tag("Hospital")
                    Text("Urgent Care").tag("Urgent Care")
                    Text("Private Practice").tag("Private Practice")
                    Text("Specialty Clinic").tag("Specialty Clinic")
                    Text("Free Clinic").tag("Free Clinic")
                    Text("Federally Qualified Health Center").tag("Federally Qualified Health Center")
                }
                .pickerStyle(MenuPickerStyle())
                .padding(AppTheme.spacingSM)
                .frame(maxWidth: .infinity, alignment: .leading)
                .background(Color.inputBg)
                .cornerRadius(AppTheme.cornerRadius)
            }
        }
        .padding(AppTheme.spacingLG)
        .glassCard()
    }
    
    private var locationSection: some View {
        VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
            Text("Location")
                .font(.headline)
                .foregroundColor(.textPrimary)
            
            GlassTextField(
                label: "Street Address",
                placeholder: "123 Main Street",
                text: $viewModel.address
            )
            
            HStack(spacing: AppTheme.spacingMD) {
                GlassTextField(
                    label: "City",
                    placeholder: "New York",
                    text: $viewModel.city
                )
                
                VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                    Text("State")
                        .font(.appCaption())
                        .foregroundColor(.textMuted)
                    
                    Picker("State", selection: $viewModel.state) {
                        Text("Select").tag("")
                        ForEach(AddClinicViewModel.usStates, id: \.self) { state in
                            Text(state).tag(state)
                        }
                    }
                    .pickerStyle(MenuPickerStyle())
                    .padding(AppTheme.spacingSM)
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .background(Color.inputBg)
                    .cornerRadius(AppTheme.cornerRadius)
                }
            }
            
            GlassTextField(
                label: "ZIP Code",
                placeholder: "10001",
                text: $viewModel.zipCode
            )
        }
        .padding(AppTheme.spacingLG)
        .glassCard()
    }
    
    private var contactSection: some View {
        VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
            Text("Contact Information")
                .font(.headline)
                .foregroundColor(.textPrimary)
            
            GlassTextField(
                label: "Phone Number",
                placeholder: "(555) 123-4567",
                text: $viewModel.phone
            )
            
            GlassTextField(
                label: "Website (optional)",
                placeholder: "https://example.com",
                text: $viewModel.website
            )
            
            GlassTextField(
                label: "Hours of Operation",
                placeholder: "Mon-Fri: 9am-5pm",
                text: $viewModel.hours
            )
        }
        .padding(AppTheme.spacingLG)
        .glassCard()
    }
    
    private var servicesSection: some View {
        VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
            Text("Services & Insurance")
                .font(.headline)
                .foregroundColor(.textPrimary)
            
            VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                Text("Specialties")
                    .font(.appCaption())
                    .foregroundColor(.textMuted)
                
                LazyVGrid(columns: [GridItem(.adaptive(minimum: 140))], spacing: 8) {
                    ForEach(AddClinicViewModel.commonSpecialties, id: \.self) { specialty in
                        SpecialtyToggle(
                            specialty: specialty,
                            isSelected: viewModel.selectedSpecialties.contains(specialty),
                            onToggle: { viewModel.toggleSpecialty(specialty) }
                        )
                    }
                }
            }
            
            VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                Text("Accepted Insurance")
                    .font(.appCaption())
                    .foregroundColor(.textMuted)
                
                LazyVGrid(columns: [GridItem(.adaptive(minimum: 140))], spacing: 8) {
                    ForEach(AddClinicViewModel.commonInsurance, id: \.self) { insurance in
                        SpecialtyToggle(
                            specialty: insurance,
                            isSelected: viewModel.selectedInsurance.contains(insurance),
                            onToggle: { viewModel.toggleInsurance(insurance) }
                        )
                    }
                }
            }
            
            VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                Text("Languages Spoken")
                    .font(.appCaption())
                    .foregroundColor(.textMuted)
                
                LazyVGrid(columns: [GridItem(.adaptive(minimum: 100))], spacing: 8) {
                    ForEach(AddClinicViewModel.commonLanguages, id: \.self) { language in
                        SpecialtyToggle(
                            specialty: language,
                            isSelected: viewModel.selectedLanguages.contains(language),
                            onToggle: { viewModel.toggleLanguage(language) }
                        )
                    }
                }
            }
            
            VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                Text("Price Range")
                    .font(.appCaption())
                    .foregroundColor(.textMuted)
                
                Picker("Price Range", selection: $viewModel.priceRange) {
                    Text("Free").tag("free")
                    Text("$").tag("$")
                    Text("$$").tag("$$")
                    Text("$$$").tag("$$$")
                    Text("Varies/Sliding Scale").tag("varies")
                }
                .pickerStyle(SegmentedPickerStyle())
            }
        }
        .padding(AppTheme.spacingLG)
        .glassCard()
    }
    
    private var additionalInfoSection: some View {
        VStack(alignment: .leading, spacing: AppTheme.spacingMD) {
            Text("Additional Information")
                .font(.headline)
                .foregroundColor(.textPrimary)
            
            VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
                Text("Notes or Description")
                    .font(.appCaption())
                    .foregroundColor(.textMuted)
                
                TextEditor(text: $viewModel.additionalInfo)
                    .frame(minHeight: 100)
                    .padding(AppTheme.spacingSM)
                    .background(Color.inputBg)
                    .cornerRadius(AppTheme.cornerRadius)
            }
            
            GlassTextField(
                label: "Your Name (for verification)",
                placeholder: "John Doe",
                text: $viewModel.submitterName
            )
            
            GlassTextField(
                label: "Your Email (for follow-up)",
                placeholder: "john@example.com",
                text: $viewModel.submitterEmail
            )
        }
        .padding(AppTheme.spacingLG)
        .glassCard()
    }
    
    private var submitButton: some View {
        Button(action: { viewModel.submitClinic() }) {
            HStack {
                if viewModel.isSubmitting {
                    ProgressView()
                        .progressViewStyle(CircularProgressViewStyle(tint: .white))
                } else {
                    Image(systemName: "plus.circle.fill")
                    Text("Submit Clinic for Review")
                }
            }
            .frame(maxWidth: .infinity)
            .padding()
            .background(networkManager.isOnline ? Color.primaryBlue : Color.gray)
            .foregroundColor(.white)
            .cornerRadius(AppTheme.buttonCornerRadius)
        }
        .disabled(!networkManager.isOnline || viewModel.isSubmitting || !viewModel.isValid)
    }
}

// MARK: - Specialty Toggle Button
struct SpecialtyToggle: View {
    let specialty: String
    let isSelected: Bool
    let onToggle: () -> Void
    
    var body: some View {
        Button(action: onToggle) {
            Text(specialty)
                .font(.appCaption())
                .padding(.horizontal, AppTheme.spacingSM)
                .padding(.vertical, 6)
                .frame(maxWidth: .infinity)
                .background(isSelected ? Color.primaryBlue : Color.inputBg)
                .foregroundColor(isSelected ? .white : .textSecondary)
                .cornerRadius(AppTheme.cornerRadius)
        }
    }
}

// MARK: - Add Clinic View Model
class AddClinicViewModel: ObservableObject {
    @Published var name = ""
    @Published var type = ""
    @Published var address = ""
    @Published var city = ""
    @Published var state = ""
    @Published var zipCode = ""
    @Published var phone = ""
    @Published var website = ""
    @Published var hours = ""
    @Published var selectedSpecialties: Set<String> = []
    @Published var selectedInsurance: Set<String> = []
    @Published var selectedLanguages: Set<String> = ["English"]
    @Published var priceRange = "varies"
    @Published var additionalInfo = ""
    @Published var submitterName = ""
    @Published var submitterEmail = ""
    
    @Published var isSubmitting = false
    @Published var showSuccess = false
    @Published var showError = false
    @Published var errorMessage = ""
    
    var isValid: Bool {
        !name.isEmpty && !type.isEmpty && !address.isEmpty && !city.isEmpty && !state.isEmpty && !phone.isEmpty
    }
    
    static let usStates = ["AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "FL", "GA", "HI", "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD", "MA", "MI", "MN", "MS", "MO", "MT", "NE", "NV", "NH", "NJ", "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC", "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY", "DC"]
    
    static let commonSpecialties = ["Primary Care", "Family Medicine", "Internal Medicine", "Pediatrics", "Women's Health", "Mental Health", "Dental", "Vision", "Pharmacy", "Emergency", "Surgery", "Cardiology", "Dermatology", "Orthopedics"]
    
    static let commonInsurance = ["Medicare", "Medicaid", "Blue Cross", "Aetna", "United Healthcare", "Cigna", "Humana", "Kaiser", "Uninsured/Self-Pay", "Sliding Scale"]
    
    static let commonLanguages = ["English", "Spanish", "Chinese", "Vietnamese", "Korean", "Tagalog", "Arabic", "French", "Russian", "Portuguese"]
    
    func toggleSpecialty(_ specialty: String) {
        if selectedSpecialties.contains(specialty) {
            selectedSpecialties.remove(specialty)
        } else {
            selectedSpecialties.insert(specialty)
        }
    }
    
    func toggleInsurance(_ insurance: String) {
        if selectedInsurance.contains(insurance) {
            selectedInsurance.remove(insurance)
        } else {
            selectedInsurance.insert(insurance)
        }
    }
    
    func toggleLanguage(_ language: String) {
        if selectedLanguages.contains(language) {
            selectedLanguages.remove(language)
        } else {
            selectedLanguages.insert(language)
        }
    }
    
    func submitClinic() {
        guard NetworkManager.shared.isOnline else {
            errorMessage = "You are currently offline. Please connect to the internet to submit a clinic."
            showError = true
            return
        }
        
        isSubmitting = true
        
        let fullAddress = "\(address), \(city), \(state) \(zipCode)"
        
        let newClinic = NewClinic(
            name: name,
            type: type,
            services: [],
            location: ClinicLocation(lat: 0, lng: 0, address: fullAddress),
            contact: phone,
            specialties: Array(selectedSpecialties),
            acceptedInsurance: Array(selectedInsurance),
            state: state,
            city: city,
            phone: phone,
            website: website,
            hours: hours,
            languages: Array(selectedLanguages),
            additionalInfo: "Submitted by: \(submitterName) (\(submitterEmail)). \(additionalInfo)",
            priceRange: priceRange
        )
        
        Task {
            do {
                let _ = try await NetworkManager.shared.addClinic(newClinic)
                await MainActor.run {
                    isSubmitting = false
                    showSuccess = true
                }
            } catch {
                await MainActor.run {
                    isSubmitting = false
                    errorMessage = error.localizedDescription
                    showError = true
                }
            }
        }
    }
}

// MARK: - View Model
class ClinicsViewModel: ObservableObject {
    @Published var clinics: [Clinic] = []
    @Published var isLoading = false
    @Published var errorMessage: String?
    
    @Published var searchTerm = ""
    @Published var selectedState = "all"
    @Published var selectedSpecialty = "all"
    @Published var selectedType = "all"
    @Published var selectedInsurance = "all"
    @Published var maxPrice: Double = 100
    
    var filteredClinics: [Clinic] {
        clinics.filter { clinic in
            let matchesSearch = searchTerm.isEmpty ||
                clinic.name.localizedCaseInsensitiveContains(searchTerm) ||
                clinic.city.localizedCaseInsensitiveContains(searchTerm) ||
                clinic.location.address.localizedCaseInsensitiveContains(searchTerm)
            
            let matchesState = selectedState == "all" || clinic.state == selectedState
            let matchesSpecialty = selectedSpecialty == "all" || clinic.specialties.contains(selectedSpecialty)
            let matchesType = selectedType == "all" || clinic.type == selectedType
            let matchesInsurance = selectedInsurance == "all" || clinic.acceptedInsurance.contains(selectedInsurance)
            let matchesPrice = clinic.services.isEmpty || clinic.services.contains { $0.fee <= maxPrice }
            
            return matchesSearch && matchesState && matchesSpecialty && matchesType && matchesInsurance && matchesPrice
        }
    }
    
    var availableStates: [String] {
        Array(Set(clinics.map { $0.state }.filter { !$0.isEmpty })).sorted()
    }
    
    var availableSpecialties: [String] {
        Array(Set(clinics.flatMap { $0.specialties }.filter { !$0.isEmpty })).sorted()
    }
    
    var availableTypes: [String] {
        Array(Set(clinics.map { $0.type }.filter { !$0.isEmpty })).sorted()
    }
    
    var availableInsurance: [String] {
        Array(Set(clinics.flatMap { $0.acceptedInsurance }.filter { !$0.isEmpty })).sorted()
    }
    
    func loadClinics() {
        isLoading = true
        errorMessage = nil
        
        Task {
            let fetchedClinics = await NetworkManager.shared.fetchClinics()
            await MainActor.run {
                self.clinics = fetchedClinics
                self.isLoading = false
            }
        }
    }
}

#Preview {
    NavigationStack {
        ClinicsView()
    }
}
