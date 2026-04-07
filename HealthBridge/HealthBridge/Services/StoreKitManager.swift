import StoreKit
import Foundation

@MainActor
class StoreKitManager: ObservableObject {

    @Published var products: [Product] = []
    @Published var isLoading = false
    @Published var purchaseError: String?

    // These product IDs must be created in App Store Connect as
    // Consumable In-App Purchases before they will appear in production.
    private let productIDs: Set<String> = [
        "com.healthbridge.app.donate.5",
        "com.healthbridge.app.donate.10",
        "com.healthbridge.app.donate.25",
        "com.healthbridge.app.donate.50",
        "com.healthbridge.app.donate.100"
    ]

    init() {
        Task { await loadProducts() }
    }

    func loadProducts() async {
        await loadProductsWithRetry()
    }

    func retry() async {
        await loadProductsWithRetry()
    }

    private func loadProductsWithRetry() async {
        isLoading = true
        purchaseError = nil

        for attempt in 1...3 {
            do {
                let loaded = try await Product.products(for: productIDs)
                if !loaded.isEmpty {
                    products = loaded.sorted { $0.price < $1.price }
                    isLoading = false
                    return
                }
            } catch {
                print("Attempt \(attempt) failed: \(error)")
            }

            // Wait 2 seconds before retry (except on last attempt)
            if attempt < 3 {
                try? await Task.sleep(nanoseconds: 2_000_000_000)
            }
        }

        // All retries exhausted
        isLoading = false
        purchaseError = "Could not load donation options. Please try again."
    }

    func purchase(_ product: Product) async -> PurchaseResult {
        do {
            let result = try await product.purchase()
            switch result {
            case .success(let verification):
                switch verification {
                case .verified(let transaction):
                    await transaction.finish()
                    return .success
                case .unverified:
                    return .failed("Purchase could not be verified.")
                }
            case .userCancelled:
                return .cancelled
            case .pending:
                return .pending
            @unknown default:
                return .failed("An unknown error occurred.")
            }
        } catch {
            return .failed(error.localizedDescription)
        }
    }

    enum PurchaseResult {
        case success
        case cancelled
        case pending
        case failed(String)
    }
}
