import SwiftUI
import MapKit

struct ClinicsView: View {
    @StateObject private var viewModel = ClinicsViewModel()
    @State private var selectedView: ViewMode = .grid
    @State private var showAddClinic = false
    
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
            
            // Disclaimer
            disclaimerSection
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
    
    var body: some View {
        Menu {
            Button("All \(title)s") {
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
    
    var body: some View {
        VStack(alignment: .leading, spacing: AppTheme.spacingSM) {
            // Name and Type
            Text(clinic.name)
                .font(.headline)
                .foregroundColor(.textPrimary)
                .lineLimit(2)
            
            Text(clinic.type)
                .font(.caption)
                .foregroundColor(.primaryBlue)
            
            // Location
            HStack {
                Image(systemName: "mappin")
                    .font(.caption)
                    .foregroundColor(.textMuted)
                Text("\(clinic.city), \(clinic.state)")
                    .font(.caption)
                    .foregroundColor(.textSecondary)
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
    
    private var isZoomedIn: Bool {
        currentSpan < 5
    }
    
    var body: some View {
        Map(position: $position) {
            ForEach(clinics.filter { $0.location.lat != 0 }) { clinic in
                if isZoomedIn {
                    Annotation(clinic.name, coordinate: CLLocationCoordinate2D(latitude: clinic.location.lat, longitude: clinic.location.lng)) {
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
                    Annotation("", coordinate: CLLocationCoordinate2D(latitude: clinic.location.lat, longitude: clinic.location.lng)) {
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
                    
                    Text(clinic.type)
                        .font(.appBody())
                        .foregroundColor(.primaryBlue)
                    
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
                    InfoRow(icon: "phone", text: clinic.phone)
                    if !clinic.website.isEmpty {
                        InfoRow(icon: "globe", text: clinic.website)
                    }
                    InfoRow(icon: "clock", text: clinic.hours)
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
    
    var body: some View {
        NavigationStack {
            ScrollView {
                Text("Add Clinic functionality would go here")
                    .padding()
            }
            .navigationTitle("Add New Clinic")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .navigationBarTrailing) {
                    Button("Close") {
                        dismiss()
                    }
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
